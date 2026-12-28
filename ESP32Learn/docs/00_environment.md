# 环境搭建与烧录

## 1. 安装 ESP-IDF

推荐使用 Espressif 官方的 ESP-IDF Installation Manager（EIM）。它会准备编译器、CMake、Ninja、Python 环境和 ESP-IDF 本身。安装完成后，从 EIM 打开 IDF Terminal，或者执行安装器提示的激活命令。

验证环境：

```sh
idf.py --version
python --version
```

如果终端提示找不到 `idf.py`，说明当前终端还没有激活 ESP-IDF 环境。

## 2. 识别串口

插入开发板前后分别执行：

```sh
# macOS
ls /dev/cu.*

# Linux
ls /dev/ttyUSB* /dev/ttyACM*
```

Windows 可在“设备管理器 → 端口”查看。USB 线必须支持数据传输；只能充电的线不会出现串口。

## 3. ESP-IDF 的常用命令

```sh
idf.py set-target esp32     # 首次选择芯片；通常每个工程只做一次
idf.py menuconfig           # 图形化配置
idf.py build                # 编译
idf.py -p PORT flash        # 烧录
idf.py -p PORT monitor      # 查看串口日志
idf.py -p PORT flash monitor
idf.py fullclean            # 删除当前工程构建缓存
```

如果你的芯片是 ESP32-S3、ESP32-C3 或其他型号，把目标改成对应名称，例如 `esp32s3` 或 `esp32c3`，同时根据开发板原理图调整引脚。课程 04 的 ADC 通道按经典 ESP32 编写，换芯片时必须同时修改 ADC 单元、通道和接线。

## 4. 首次烧录

```sh
cd ESP32Learn/modules/00_hello_world
idf.py set-target esp32
idf.py build
idf.py -p PORT flash monitor
```

正常情况下，串口会显示 ESP-IDF 启动日志、芯片核心数、Flash 容量和课程欢迎信息。

## 5. 建议的开发循环

1. 一次只修改一个行为；
2. 执行 `idf.py build`，先处理第一个编译错误；
3. 烧录并观察日志；
4. 记录预期和实际现象；
5. 用 `ESP_LOGI` 输出状态，用 `ESP_ERROR_CHECK` 尽早暴露错误；
6. 功能稳定后再重构代码。
