# 00 - Hello World

目标：认识最小 ESP-IDF 工程，完成第一次编译、烧录和串口监视。

本章不需要额外接线。程序通过 ESP-IDF API 读取芯片信息，并用 `ESP_LOGI` 输出带时间戳和标签的日志。

```sh
idf.py set-target esp32
idf.py build
idf.py -p PORT flash monitor
```

需要观察：

- ROM 与 bootloader 启动日志；
- 项目名称、ESP-IDF 版本、芯片核心数和 Flash 容量；
- `app_main()` 返回后系统没有退出，而只是删除了主任务。

练习：

1. 增加一条包含自己名字的日志；
2. 分别使用 `ESP_LOGI`、`ESP_LOGW`、`ESP_LOGE`，观察颜色和级别；
3. 故意删掉一个分号，阅读并定位编译器报出的文件名和行号。
