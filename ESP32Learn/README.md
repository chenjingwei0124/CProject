# ESP32Learn：ESP32 中文入门教程

这是一套以 **ESP-IDF + C 语言** 为主线的 ESP32 实践教程，面向已经学过一点 C 语言、第一次接触嵌入式开发的学习者。每个模块都是独立工程，可以单独配置、编译、烧录和修改。

代码以经典 `ESP32 / ESP32-WROOM-32 / ESP32-DevKitC` 为默认硬件，使用 3.3 V 逻辑。教程接口兼容 ESP-IDF 5.4 及 6.x；建议使用当前稳定版 ESP-IDF。

## 你需要准备

- 一块 ESP32 开发板；
- 一根可传输数据的 USB 线；
- LED、220 Ω～1 kΩ 电阻、按键、10 kΩ 电位器和面包板（没有元件也能完成 00、05、06、07、08）；
- 安装好 ESP-IDF 的电脑；
- C 语言基础：变量、函数、数组、指针和结构体。

> ESP32 的 GPIO 只能承受 3.3 V。不要把 5 V 直接接到 GPIO，也不要让 LED 在没有限流电阻的情况下工作。

## 学习路线

| 模块 | 主题 | 核心知识 | 额外硬件 |
| --- | --- | --- | --- |
| 00 | Hello World | 工程结构、日志、芯片信息 | 无 |
| 01 | GPIO 闪灯 | 数字输出、周期任务 | LED（多数板载 GPIO2 LED 可用） |
| 02 | 按键中断 | 输入、上拉、中断、队列、消抖 | 按键 + LED |
| 03 | PWM 呼吸灯 | LEDC、占空比、渐变 | LED |
| 04 | ADC 采样 | 模数转换、平均滤波、校准 | 电位器 |
| 05 | FreeRTOS 队列 | 任务、队列、阻塞、任务通信 | 无 |
| 06 | NVS 存储 | Flash 键值存储、提交、掉电保存 | 无 |
| 07 | Wi-Fi Station | 事件循环、重连、IP 地址 | Wi-Fi |
| 08 | HTTP 客户端 | 联网请求、事件回调、响应处理 | Wi-Fi |
| 09 | 网页控制 LED | HTTP Server、REST 接口、综合项目 | Wi-Fi + LED |

推荐严格按编号完成。每章先让原始代码跑起来，再完成该目录 `README.md` 中的练习。

## 第一次运行

先激活 ESP-IDF 环境。使用 ESP-IDF Installation Manager 安装时，可以直接打开对应版本的 IDF Terminal；传统安装方式通常需要执行安装目录给出的激活脚本。

```sh
cd ESP32Learn/modules/00_hello_world
idf.py set-target esp32
idf.py build
idf.py -p /dev/cu.usbserial-0001 flash monitor
```

串口名称因电脑和开发板而异：

- macOS 通常是 `/dev/cu.usbserial-*` 或 `/dev/cu.SLAB_USBtoUART`；
- Linux 通常是 `/dev/ttyUSB0` 或 `/dev/ttyACM0`；
- Windows 通常是 `COM3`、`COM4` 等。

退出串口监视器：`Ctrl+]`。

## 使用课程 Makefile

在 `ESP32Learn` 目录中可以少敲一些命令：

```sh
make list
make configure MODULE=01_gpio_blink
make build MODULE=01_gpio_blink
make flash MODULE=01_gpio_blink PORT=/dev/cu.usbserial-0001
make monitor MODULE=01_gpio_blink PORT=/dev/cu.usbserial-0001
```

带 Wi-Fi 的模块在首次构建前需要配置：

```sh
cd modules/07_wifi_station
idf.py menuconfig
```

进入 `ESP32Learn course configuration`，填写 Wi-Fi 名称和密码。配置生成的 `sdkconfig` 已被 Git 忽略，避免误提交密码。

## 工程结构怎么看

每个模块最少包含：

```text
模块目录/
├── CMakeLists.txt          # 整个 ESP-IDF 工程入口
├── README.md               # 接线、现象与练习
└── main/
    ├── CMakeLists.txt      # 注册当前组件的源文件
    ├── Kconfig.projbuild   # 可选：menuconfig 参数
    └── main.c              # app_main 入口
```

ESP-IDF 启动 FreeRTOS 后会调用 `app_main()`；它相当于普通 C 程序的 `main()`，但可以创建任务并使用硬件驱动。

## 配套材料

- [环境搭建与烧录](docs/00_environment.md)
- [电路与 GPIO 安全基础](docs/01_hardware_basics.md)
- [四周学习计划](docs/02_learning_plan.md)
- [常见故障排查](docs/03_troubleshooting.md)
- [进阶方向与项目题目](docs/04_next_steps.md)

## 官方资料

- [ESP-IDF 编程指南](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/)
- [ESP-IDF GitHub 仓库](https://github.com/espressif/esp-idf)
- [ESP32 数据手册](https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf)

遇到接口差异时，优先查看自己所安装 ESP-IDF 版本的文档，而不是照搬网络上的旧代码。
