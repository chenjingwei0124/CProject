# 08 - HTTP 客户端

目标：在 Wi-Fi 连接之上完成一个 HTTP GET 请求，观察 DNS/TCP/HTTP 的分层结果和事件回调。

```sh
idf.py menuconfig
# 填写 Wi-Fi，并可修改默认 URL
idf.py build
idf.py -p PORT flash monitor
```

程序将网络连接封装到 `wifi_connect.c/.h`。主程序只关心“连接网络 → 创建客户端 → 发起请求 → 查看状态码 → 释放客户端”。响应正文可能分多次到达，因此在 `HTTP_EVENT_ON_DATA` 中逐块处理，而不能假设一次回调就是完整响应。

默认 URL 使用明文 HTTP，仅用于学习。真实产品应使用 HTTPS，校验证书或启用受信任证书包，绝不能通过“跳过证书校验”来解决 TLS 错误。

练习：

1. 请求一个返回 JSON 的测试服务并打印 `Content-Type`；
2. 只在状态码为 2xx 时处理正文；
3. 为连接、读取和整体操作分别设计超时与有限重试；
4. 阅读 ESP HTTP Client 文档，为 HTTPS 配置证书验证。
