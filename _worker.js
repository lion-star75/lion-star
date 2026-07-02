const userID = 'd342d11e-d424-4583-b36e-524ab1f4441d';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // صفحه اصلی سرور برای تست روشن بودن
    if (url.pathname === '/') {
      return new Response("🦁 LIONSTAR SERVER IS ACTIVE 🦁\n\nStatus: Online\nSystem: Ready for VLESS Connection", {
        status: 200,
        headers: { "Content-Type": "text/plain;charset=utf-8" }
      });
    }
    
    // بررسی اتصال و بسطِ شبکه
    const upgradeHeader = request.headers.get('Upgrade');
    if (!upgradeHeader || upgradeHeader !== 'websocket') {
      return new Response("🦁 VLESS Proxy Node 🦁", { status: 404 });
    }
    
    // ایجاد تونل امن اولیه
    const webSocketPair = new WebSocketPair();
    const [client, server] = Object.values(webSocketPair);
    server.accept();
    
    return new Response(null, { status: 101, webSocket: client });
  }
};
