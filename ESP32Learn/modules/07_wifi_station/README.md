# 07 - Wi-Fi Station

目标：把 ESP32 作为 Station 连接 2.4 GHz 无线路由器，理解事件驱动连接和重试。

配置并运行：

```sh
idf.py menuconfig
# ESP32Learn course configuration → 填写 SSID 和密码
idf.py build
idf.py -p PORT flash monitor
```

成功后日志会显示路由器通过 DHCP 分配的 IPv4 地址。连接过程不是一个立即返回结果的同步函数：Wi-Fi 驱动发布事件，事件处理器响应启动、断开和获得 IP，事件组让 `app_main` 等待最终状态。

空密码会使用开放网络模式；非空密码的示例最低认证阈值是 WPA2-PSK。企业网络、网页认证门户和仅 5 GHz 网络不适合直接使用本示例。

练习：

1. 连接成功后关闭路由器，观察重试；
2. 增加一个 LED：连接中快闪、成功常亮、失败慢闪；
3. 把网络初始化封装成独立的 `wifi_connect.c/.h`，只暴露一个简单接口。
