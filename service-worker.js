const CACHE_NAME = 'diario-bordo-v1';
const urlsToCache = [
  './',
  './index.html',
  './estilo.css',
  './script.js',
  './manifest.json',
  './icons/caderno-192x192.png',
  './icons/caderno-512x512.png'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache aberto');
        // Adicionar recursos um por um para evitar falha total se algum não existir
        return Promise.allSettled(
          urlsToCache.map(url => 
            cache.add(url).catch(err => {
              console.warn(`Não foi possível fazer cache de ${url}:`, err);
              return null;
            })
          )
        );
      })
      .catch((error) => {
        console.log('Erro ao adicionar ao cache:', error);
      })
  );
  // Força a ativação imediata do novo service worker
  self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Removendo cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Assume controle imediato de todas as páginas
  return self.clients.claim();
});

// Interceptação de requisições (estratégia Cache First)
self.addEventListener('fetch', (event) => {
  // Ignorar requisições que não são GET
  if (event.request.method !== 'GET') {
    return;
  }
  
  // O service worker só intercepta requisições do mesmo origin por padrão
  // Requisições externas (como Google Fonts) não são interceptadas
  
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retorna do cache se disponível
        if (response) {
          return response;
        }
        
        // Busca na rede
        return fetch(event.request).then((response) => {
          // Verifica se a resposta é válida
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          // Clona a resposta para cache
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          
          return response;
        }).catch(() => {
          // Se estiver offline e não houver cache, retorna página offline
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }
          // Para outros recursos, retorna resposta vazia ou erro
          return new Response('Recurso não disponível offline', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
      })
      .catch(() => {
        // Fallback final
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
        return new Response('Recurso não disponível offline', {
          status: 503,
          statusText: 'Service Unavailable'
        });
      })
  );
});


