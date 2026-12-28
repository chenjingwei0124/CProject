# 常见故障排查

## 找不到 `idf.py`

当前终端没有激活 ESP-IDF。请从 EIM 打开 IDF Terminal，或执行安装器给出的激活脚本，然后运行 `idf.py --version`。

## 找不到串口

按顺序检查：USB 线是否支持数据、接口是否插稳、系统是否识别 USB-UART 芯片、驱动是否安装、串口是否被其他程序占用。

## `Failed to connect` 或一直出现连接点

部分开发板不能自动进入下载模式：按住 `BOOT`，点击一次 `EN/RESET`，看到开始连接或写入后松开 `BOOT`。降低波特率也可能改善质量：

```sh
idf.py -p PORT -b 115200 flash
```

## Linux 报 `Permission denied`

确认用户有访问串口设备的权限。不同发行版常用的用户组是 `dialout` 或 `uucp`；修改组后通常要注销并重新登录。

## 不断重启

重点看重启前最后一段日志和 reset reason：

- `Brownout detector`：供电或 USB 线压降问题；
- `Task watchdog`：任务长时间不阻塞、关中断太久或死循环；
- `Guru Meditation`：非法内存访问、栈溢出或断言失败；
- 启动模式错误：启动相关引脚电平不正确。

保留完整回溯地址。用当前工程的 ELF 文件运行监视器时，ESP-IDF 通常会自动解析源码位置。

## LED 不亮或逻辑相反

确认板载 LED 的实际 GPIO。有些板载 LED 是低电平点亮，需要把 0/1 逻辑反转；有些新开发板使用可寻址 RGB LED，不能按普通 GPIO LED 驱动。

## Wi-Fi 一直失败

- ESP32 经典型号只支持 2.4 GHz；
- 检查 SSID、密码和认证方式；
- 首次设置后重新运行 `idf.py menuconfig`；
- 企业认证、网页认证门户和只开放 5 GHz 的网络不能直接套用本课程；
- 如果 `sdkconfig` 保留了旧配置，可修改配置或在确认无需保留后执行 `idf.py fullclean`。

## 修改代码后现象没变化

确认烧录的是当前模块和当前串口。观察构建输出中的项目路径，烧录后按一次复位，并在日志中核对程序名称。
