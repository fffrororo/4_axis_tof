// AUTO-GENERATED build bundle (board=fc)
const PAYLOAD = {"target":{"project":"204b4ca4a0220958e5c47d627d00d6366cefd968542e399eca95add774ca98ca","schematic":"Schematic1"},"pages":[{"title":"STM32F405RGT6 飞控板 v1.2 P1  MCU 全部 64 引脚（U1:1 信号 / U1:2 电源）","notes":["U1 为厂商多部件符号, 位号同为 U1、网表合并 64 脚: U1:1 只绘制 55 个信号脚, U1:2 只绘制 9 个电源脚。","v1.2 引脚过滤: 本页仅布线 55 个信号脚；电源脚 1/12/13/18/19/32/48/63/64 只在本工程 P2 的 U1:2 绘制。","空置脚 PA0/PB2/PB3/PB9/PC14/PC15 显式 No-Connect；电源分配见 P2；PA15/PB4 关闭 JTAG 仅留 SWD。"],"blocks":[{"title":"U1 STM32F405RGT6 LQFP-64 信号脚","x":300,"y":680,"w":520,"h":600,"items":[{"ref":"U1","part":"STM32F405RGT6","val":"STM32F405RGT6","w":360,"stub":64,"x":610,"pins":{"PA0":"NC","PA1":"COMP_EN","PA2":"USART2_TX","PA3":"USART2_RX","PA4":"SPI1_NSS","PA5":"SPI1_SCK","PA6":"SPI1_MISO","PA7":"SPI1_MOSI","PA8":"WS2812_DIN_MCU","PA9":"USART1_TX","PA10":"USART1_RX","PA11":"USB_DM","PA12":"USB_DP","PA13":"SWDIO","PA14":"SWCLK","PA15":"TOF_XSHUT_F","PB0":"TOF_XSHUT_R","PB1":"TOF_XSHUT_U","PB2":"NC","PB3":"NC","PB4":"TOF_INT_F","PB5":"PDB_PG","PB6":"I2C1_SCL","PB7":"I2C1_SDA","PB8":"TOF_XSHUT_D","PB9":"NC","PB10":"IMU_INT1","PB11":"TIME_SYNC","PB12":"FLASH_CS","PB13":"SPI2_SCK","PB14":"SPI2_MISO","PB15":"SPI2_MOSI","PC0":"VBAT_SENSE","PC1":"USB_VBUS_SENSE","PC2":"TOF_PWR_EN","PC3":"TCA_RESET","PC4":"TOF_XSHUT_B","PC5":"TOF_XSHUT_L","PC6":"ESC_PWM1_MCU","PC7":"ESC_PWM2_MCU","PC8":"ESC_PWM3_MCU","PC9":"ESC_PWM4_MCU","PC10":"COMP_RESET","PC11":"INA226_ALERT","PC12":"UART5_TX","PC13":"BUZZER_CTL","PC14":"NC","PC15":"NC","PD2":"UART5_RX","PH0":"HSE_IN","PH1":"HSE_OUT","NRST":"NRST","BOOT0":"BOOT0","VCAP_1":"VCAP1","VCAP_2":"VCAP2","VBAT":"3V3","VDD":"3V3","VSS":"GND","VDDA":"3V3A","VSSA":"GND"},"y":470,"cellW":660,"cellH":620,"subPart":"STM32F405RGT6.1","visiblePins":["2","3","4","5","6","7","8","9","10","11","14","15","16","17","20","21","22","23","24","25","26","27","28","29","30","31","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47","49","50","51","52","53","54","55","56","57","58","59","60","61","62"],"dsStatus":"EXACT","datasheet":"https://www.st.com/resource/en/datasheet/stm32f405rg.pdf"}]}],"flags":[],"name":"P1"},{"title":"STM32F405RGT6 飞控板 v1.2 P2  MCU 电源脚 / VDD-VDDA-VBAT 去耦","notes":["U1:2 为同一器件 U1 的电源部件（与 P1 的 U1:1 共用位号, 网表合并为 64 脚）。","电源分配: 1 VBAT / 19,32,48,64 VDD → 3V3 ; 13 VDDA → 3V3A ; 12 VSSA / 18,63 VSS → GND。","去耦: VDD 4 路各 100 nF + 10 µF ; VDDA 100 nF + 1 µF ; VBAT 100 nF。"],"blocks":[{"title":"U1:2 电源部件 + 去耦","x":40,"y":660,"w":1090,"items":[{"ref":"U1:2","part":"STM32F405RGT6","val":"STM32F405RGT6","w":360,"stub":64,"x":230,"pins":{"VBAT":"3V3","VDD":"3V3","VSS":"GND","VDDA":"3V3A","VSSA":"GND"},"designator":"U1","subPart":"STM32F405RGT6.2","visiblePins":["1","12","13","18","19","32","48","63","64"],"y":620,"cellW":380,"cellH":260,"dsStatus":"EXACT","datasheet":"https://www.st.com/resource/en/datasheet/stm32f405rg.pdf"},{"ref":"C6","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":130,"y":470,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C7","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":400,"y":470,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C8","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":670,"y":470,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C9","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":470,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C10","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":130,"y":270,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C11","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":400,"y":270,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C12","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":670,"y":270,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C13","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":270,"cellW":270,"cellH":200,"dsStatus":"TBD_BOM_FREEZE"}],"h":640}],"flags":[],"name":"P2"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  MCU 最小系统 / HSE / 复位 / BOOT0 / SWD / 去耦","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"Y1","part":"8MHz5032(2p)18pF±20ppm","val":"8MHz 18pF","w":80,"stub":30,"pins":{"1":"HSE_IN","2":"HSE_OUT"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"C1","part":"C0603","val":"18pF","w":60,"stub":30,"pins":{"1":"HSE_IN","2":"GND"},"x":580,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C2","part":"C0603","val":"18pF","w":60,"stub":30,"pins":{"1":"HSE_OUT","2":"GND"},"x":940,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R1","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"NRST"},"x":220,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C3","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"NRST","2":"GND"},"x":580,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"SW1","part":"BUTTON6*6*4.3","val":"NRST KEY","w":100,"stub":30,"pins":{"1":"NRST","2":"GND","3":"NRST","4":"GND","5":"NRST","6":"GND"},"x":580,"y":370,"cellW":1090,"cellH":190,"dsStatus":"FAMILY_REFERENCE"},{"ref":"R2","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"BOOT0","2":"GND"},"x":220,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"JP1","part":"HX-1.25-2AWB","val":"BOOT0 JUMPER","w":100,"stub":30,"pins":{"1":"BOOT0","2":"3V3","3":"NC","4":"NC"},"x":580,"y":270,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"C4","part":"C0603","val":"2.2uF","w":60,"stub":30,"pins":{"1":"VCAP1","2":"GND"},"x":940,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C5","part":"C0603","val":"2.2uF","w":60,"stub":30,"pins":{"1":"VCAP2","2":"GND"},"x":220,"y":170,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":620}],"flags":[],"name":"P3"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  MCU 最小系统 / HSE / 复位 / BOOT0 / SWD / 去耦","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J1","part":"HX-1.25-4ALB","val":"SWD 4P","w":120,"stub":30,"pins":{"1":"3V3","2":"SWDIO","3":"SWCLK","4":"GND","5":"NC","6":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html"}],"h":220}],"flags":[],"name":"P4"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J2","part":"HX-1.25-2AWB","val":"5V IN 2P","w":110,"stub":30,"pins":{"1":"FC_5V","2":"GND","3":"NC","4":"NC"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"D1","part":"SS54","val":"SS54 (USB OR)","w":70,"stub":30,"pins":{"C":"5V_OR","A":"USB_VBUS"},"x":580,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"D2","part":"SS54","val":"SS54 (PDB OR)","w":70,"stub":30,"pins":{"C":"5V_OR","A":"FC_5V"},"x":940,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"C14","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"5V_OR","2":"GND"},"x":220,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"U2","part":"TPS6282533DMQR","val":"TPS6282533","w":160,"stub":32,"pins":{"VIN":"5V_OR","EN":"5V_OR","FB":"FB3V3","SW":"SW3V3","GND":"GND","PG":"3V3_PG"},"x":580,"y":370,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.ti.com/lit/ds/symlink/tps62825.pdf"},{"ref":"L1","part":"1uH","val":"1uH","w":80,"stub":30,"pins":{"1":"SW3V3","2":"3V3"},"x":220,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R3","part":"R0603","val":"45.3k","w":60,"stub":30,"pins":{"1":"3V3","2":"FB3V3"},"x":580,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R4","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"FB3V3","2":"GND"},"x":940,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C15","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":220,"y":170,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C16","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":580,"y":170,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP1","part":"TP-红色测试点","val":"3V3","w":55,"stub":25,"pins":{"1":"3V3"},"x":940,"y":170,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":620}],"flags":[],"name":"P5"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"U3","part":"TPS7A2033PDBV","val":"TPS7A2033","w":160,"stub":32,"pins":{"IN":"3V3","EN":"3V3","OUT":"3V3A","GND":"GND","NC":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.ti.com/lit/ds/symlink/tps7a20.pdf"},{"ref":"C17","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C18","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP2","part":"TP-红色测试点","val":"3V3A","w":55,"stub":25,"pins":{"1":"3V3A"},"x":940,"y":470,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"U4","part":"TPS22918DBVR","val":"TPS22918","w":170,"stub":32,"pins":{"VIN":"3V3","ON":"TOF_PWR_EN","VOUT":"3V3_TOF","CT":"TOF_CT","QOD":"GND","GND":"GND"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.ti.com/lit/ds/symlink/tps22918.pdf"},{"ref":"R5","part":"R0603","val":"100k","w":60,"stub":30,"pins":{"1":"TOF_PWR_EN","2":"GND"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C19","part":"C0603","val":"1nF","w":60,"stub":30,"pins":{"1":"TOF_CT","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C20","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"3V3_TOF","2":"GND"},"x":940,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":610}],"flags":[],"name":"P6"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"TP3","part":"TP-红色测试点","val":"3V3_TOF","w":55,"stub":25,"pins":{"1":"3V3_TOF"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"F1","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF0"},"x":580,"y":660,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C21","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF0","2":"GND"},"x":940,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"F2","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF1"},"x":220,"y":560,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C22","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF1","2":"GND"},"x":580,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"F3","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF2"},"x":940,"y":560,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C23","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF2","2":"GND"},"x":220,"y":460,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"F4","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF3"},"x":580,"y":460,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C24","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF3","2":"GND"},"x":940,"y":460,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"F5","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF4"},"x":220,"y":360,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C25","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF4","2":"GND"},"x":580,"y":360,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"F6","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF5"},"x":940,"y":360,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/0603L010%252F33V/51790157.html"},{"ref":"C26","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF5","2":"GND"},"x":220,"y":260,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":530}],"flags":[],"name":"P7"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  I2C1 主总线 / TCA9548A 通道分配 / 上拉与 ESD","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"U5","part":"TCA9548APWR","val":"TCA9548APWR","w":330,"stub":36,"pins":{"VCC":"3V3","GND":"GND","A0":"GND","A1":"GND","A2":"GND","RESET#":"TCA_RESET","SDA":"I2C1_SDA","SCL":"I2C1_SCL","SD0":"I2C_CH0_SDA","SC0":"I2C_CH0_SCL","SD1":"I2C_CH1_SDA","SC1":"I2C_CH1_SCL","SD2":"I2C_CH2_SDA","SC2":"I2C_CH2_SCL","SD3":"I2C_CH3_SDA","SC3":"I2C_CH3_SCL","SD4":"I2C_CH4_SDA","SC4":"I2C_CH4_SCL","SD5":"I2C_CH5_SDA","SC5":"I2C_CH5_SCL","SD6":"NC","SC6":"NC","SD7":"NC","SC7":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.ti.com/lit/ds/symlink/tca9548a.pdf"},{"ref":"R6","part":"R0603","val":"1.5k","w":60,"stub":30,"pins":{"1":"3V3","2":"I2C1_SDA"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R7","part":"R0603","val":"1.5k","w":60,"stub":30,"pins":{"1":"3V3","2":"I2C1_SCL"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R8","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"TCA_RESET"},"x":940,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R9","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"INA226_ALERT"},"x":220,"y":370,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R10","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"PDB_PG"},"x":580,"y":370,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C27","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":370,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"D3","part":"TPD4E05U06DQAR_C125795","val":"TPD4E05U06","w":130,"stub":30,"pins":{"D1+":"I2C1_SDA","D1-":"GND","D2+":"I2C1_SCL","D2-":"GND","GND":"GND","NC":"NC"},"x":580,"y":180,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.ti.com/lit/ds/symlink/tpd4e05u06.pdf"}],"h":610}],"flags":[],"name":"P8"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  I2C1 主总线 / TCA9548A 通道分配 / 上拉与 ESD","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"TP10","part":"TP-红色测试点","val":"SDA","w":55,"stub":25,"pins":{"1":"I2C1_SDA"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"TP11","part":"TP-红色测试点","val":"SCL","w":55,"stub":25,"pins":{"1":"I2C1_SCL"},"x":580,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"TP12","part":"TP-红色测试点","val":"TOF_INT_F","w":65,"stub":25,"pins":{"1":"TOF_INT_F"},"x":940,"y":660,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":130}],"flags":[],"name":"P9"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J4","part":"HX-1.25-6AWB","val":"TOF_CH0 L5CX TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF0","2":"GND","3":"I2C_CH0_SDA","4":"I2C_CH0_SCL","5":"TOF_XSHUT_F","6":"TOF_INT_F","7":"NC","8":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R11","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF0","2":"TOF_XSHUT_F"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C28","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF0","2":"GND"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J5","part":"HX-1.25-6AWB","val":"TOF_CH1 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF1","2":"GND","3":"I2C_CH1_SDA","4":"I2C_CH1_SCL","5":"TOF_XSHUT_B","6":"TOF_INT_B","7":"NC","8":"NC"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R12","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF1","2":"TOF_XSHUT_B"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C29","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF1","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP5","part":"TP-红色测试点","val":"INT_B","w":55,"stub":25,"pins":{"1":"TOF_INT_B"},"x":940,"y":180,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":610}],"flags":[],"name":"P10"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J6","part":"HX-1.25-6AWB","val":"TOF_CH2 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF2","2":"GND","3":"I2C_CH2_SDA","4":"I2C_CH2_SCL","5":"TOF_XSHUT_L","6":"TOF_INT_L","7":"NC","8":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R13","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF2","2":"TOF_XSHUT_L"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C30","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF2","2":"GND"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP6","part":"TP-红色测试点","val":"INT_L","w":55,"stub":25,"pins":{"1":"TOF_INT_L"},"x":940,"y":470,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"J7","part":"HX-1.25-6AWB","val":"TOF_CH3 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF3","2":"GND","3":"I2C_CH3_SDA","4":"I2C_CH3_SCL","5":"TOF_XSHUT_R","6":"TOF_INT_R","7":"NC","8":"NC"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R14","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF3","2":"TOF_XSHUT_R"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C31","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF3","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP7","part":"TP-红色测试点","val":"INT_R","w":55,"stub":25,"pins":{"1":"TOF_INT_R"},"x":940,"y":180,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":610}],"flags":[],"name":"P11"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J8","part":"HX-1.25-6AWB","val":"TOF_CH4 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF4","2":"GND","3":"I2C_CH4_SDA","4":"I2C_CH4_SCL","5":"TOF_XSHUT_U","6":"TOF_INT_U","7":"NC","8":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R15","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF4","2":"TOF_XSHUT_U"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C32","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF4","2":"GND"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP8","part":"TP-红色测试点","val":"INT_U","w":55,"stub":25,"pins":{"1":"TOF_INT_U"},"x":940,"y":470,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"J9","part":"HX-1.25-6AWB","val":"TOF_CH5 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF5","2":"GND","3":"I2C_CH5_SDA","4":"I2C_CH5_SCL","5":"TOF_XSHUT_D","6":"TOF_INT_D","7":"NC","8":"NC"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-6AWB/54760455.html"},{"ref":"R16","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF5","2":"TOF_XSHUT_D"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C33","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF5","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"TP9","part":"TP-红色测试点","val":"INT_D","w":55,"stub":25,"pins":{"1":"TOF_INT_D"},"x":940,"y":180,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":610}],"flags":[],"name":"P12"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"U6","part":"ICM-42688-P","val":"ICM-42688-P","w":420,"stub":36,"pins":{"AP_SDO/AP_AD0":"SPI1_MISO","RESV":"NC","INT1/INT":"IMU_INT1","VDDIO":"3V3","GND":"GND","VDD":"3V3A","INT2/FSYNC/CLKIN":"NC","AP_CS":"SPI1_NSS","AP_SCL/AP_SCLK":"SPI1_SCK","AP_SDA/AP_SDIO/AP_SDI":"SPI1_MOSI"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/ICM-42688-P/1941231.html"},{"ref":"C34","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C35","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"U7","part":"BMP390","val":"BMP390","w":170,"stub":32,"pins":{"VDDIO":"3V3","VDD":"3V3A","VSS":"GND","SCK":"I2C1_SCL","SDI":"I2C1_SDA","SDO":"GND","CSB":"3V3","INT":"NC"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://www.bosch-sensortec.com/media/boschsensortec/downloads/datasheets/bst-bmp390-ds002.pdf"},{"ref":"C36","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3A","2":"GND"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"C37","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":610}],"flags":[],"name":"P13"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"U8","part":"W25Q128JVSIQ","val":"W25Q128JVSIQ","w":240,"stub":32,"pins":{"CS#":"FLASH_CS","DO":"SPI2_MISO","IO2":"3V3","GND":"GND","DI":"SPI2_MOSI","CLK":"SPI2_SCK","IO3":"3V3","VCC":"3V3"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/W25Q128JVSIQ/98729.html"},{"ref":"C38","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3","2":"GND"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J10","part":"TypeC-16PIN","val":"USB-C 16P","w":200,"stub":32,"pins":{"GND":"GND","VBUS":"USB_VBUS","SBU2":"NC","CC1":"USB_CC1","DN2":"USB_DM","DP1":"USB_DP","DN1":"USB_DM","DP2":"USB_DP","SBU1":"NC","CC2":"USB_CC2","SHELL":"GND"},"x":580,"y":280,"cellW":1090,"cellH":190,"dsStatus":"FAMILY_REFERENCE"},{"ref":"U9","part":"USBLC6-2SC6","val":"USBLC6-2SC6","w":180,"stub":30,"pins":{"I/O1":"USB_DM","GND":"GND","I/O2":"USB_DP","VBUS":"USB_VBUS"},"x":220,"y":180,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://www.st.com/resource/en/datasheet/usblc6-2.pdf"},{"ref":"R17","part":"R0603","val":"5.1k","w":60,"stub":30,"pins":{"1":"USB_CC1","2":"GND"},"x":580,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R18","part":"R0603","val":"5.1k","w":60,"stub":30,"pins":{"1":"USB_CC2","2":"GND"},"x":940,"y":180,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R19","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"USB_VBUS","2":"USB_VBUS_SENSE"},"x":220,"y":80,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R20","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"USB_VBUS_SENSE","2":"GND"},"x":580,"y":80,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":710}],"flags":[],"name":"P14"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"C39","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"USB_VBUS_SENSE","2":"GND"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":130}],"flags":[],"name":"P15"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J11","part":"HX-1.25-4ALB","val":"DEBUG USART1","w":140,"stub":30,"pins":{"1":"3V3","2":"USART1_TX","3":"USART1_RX","4":"GND","5":"NC","6":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html"},{"ref":"J12","part":"HX-1.25-4ALB","val":"ELRS USART2","w":140,"stub":30,"pins":{"1":"5V_OR","2":"USART2_RX","3":"USART2_TX","4":"GND","5":"NC","6":"NC"},"x":580,"y":380,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-4ALB/54760446.html"},{"ref":"J13","part":"HX-1.25-8AWB","val":"COMPANION 8P","w":190,"stub":30,"pins":{"1":"GND","2":"GND","3":"UART5_TX","4":"UART5_RX","5":"TIME_SYNC","6":"COMP_RESET","7":"COMP_EN","8":"NC","9":"NC","10":"NC"},"x":580,"y":190,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-8AWB/54760457.html"}],"h":600}],"flags":[],"name":"P16"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"J14","part":"HX-1.25-8AWB","val":"PDB 8P","w":190,"stub":30,"pins":{"1":"GND","2":"GND","3":"I2C1_SDA","4":"I2C1_SCL","5":"INA226_ALERT","6":"VBAT_SENSE","7":"PDB_PG","8":"COMP_EN","9":"NC","10":"NC"},"x":580,"y":570,"cellW":1090,"cellH":190,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-8AWB/54760457.html"},{"ref":"R21","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM1_MCU","2":"ESC_PWM1"},"x":220,"y":470,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J15","part":"HX-1.25-2AWB","val":"PWM1 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM1","2":"GND","3":"NC","4":"NC"},"x":580,"y":470,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"TP13","part":"TP-红色测试点","val":"M1","w":55,"stub":25,"pins":{"1":"ESC_PWM1"},"x":940,"y":470,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"R22","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM2_MCU","2":"ESC_PWM2"},"x":220,"y":370,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J16","part":"HX-1.25-2AWB","val":"PWM2 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM2","2":"GND","3":"NC","4":"NC"},"x":580,"y":370,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"TP14","part":"TP-红色测试点","val":"M2","w":55,"stub":25,"pins":{"1":"ESC_PWM2"},"x":940,"y":370,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"R23","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM3_MCU","2":"ESC_PWM3"},"x":220,"y":270,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J17","part":"HX-1.25-2AWB","val":"PWM3 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM3","2":"GND","3":"NC","4":"NC"},"x":580,"y":270,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"TP15","part":"TP-红色测试点","val":"M3","w":55,"stub":25,"pins":{"1":"ESC_PWM3"},"x":940,"y":270,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"R24","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM4_MCU","2":"ESC_PWM4"},"x":220,"y":170,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"J18","part":"HX-1.25-2AWB","val":"PWM4 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM4","2":"GND","3":"NC","4":"NC"},"x":580,"y":170,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/HX-1.25-2AWB/54760451.html"},{"ref":"TP16","part":"TP-红色测试点","val":"M4","w":55,"stub":25,"pins":{"1":"ESC_PWM4"},"x":940,"y":170,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"}],"h":620}],"flags":[],"name":"P17"},{"title":"STM32F405RGT6 飞控板 v1.2 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":660,"w":1090,"items":[{"ref":"BZ1","part":"buzzer","val":"5V BUZZER","w":90,"stub":28,"pins":{"+":"5V_OR","-":"BUZZ_N"},"x":220,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"Q1","part":"2N7002","val":"2N7002","w":80,"stub":28,"pins":{"G":"BUZZ_G","D":"BUZZ_N","S":"GND"},"x":580,"y":660,"cellW":360,"cellH":100,"dsStatus":"EXACT","datasheet":"https://item.szlcsc.com/datasheet/2N7002/774254.html"},{"ref":"R25","part":"R0603","val":"100R","w":60,"stub":28,"pins":{"1":"BUZZER_CTL","2":"BUZZ_G"},"x":940,"y":660,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R26","part":"R0603","val":"100k","w":60,"stub":28,"pins":{"1":"BUZZ_G","2":"GND"},"x":220,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"R27","part":"R0603","val":"330R","w":60,"stub":28,"pins":{"1":"WS2812_DIN_MCU","2":"WS2812_DIN"},"x":580,"y":560,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"},{"ref":"LED1","part":"WS2812B","val":"WS2812B","w":110,"stub":28,"pins":{"VDD":"5V_OR","DIN":"WS2812_DIN","DOUT":"NC","GND":"GND"},"x":940,"y":560,"cellW":360,"cellH":100,"dsStatus":"FAMILY_REFERENCE"},{"ref":"C40","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"5V_OR","2":"GND"},"x":220,"y":460,"cellW":360,"cellH":100,"dsStatus":"TBD_BOM_FREEZE"}],"h":330}],"flags":[],"name":"P18"}]};
// ===== DSH schematic layout engine v1.2 (JLC EDA Pro CLI Source API) =====
// v1.2 changes over v1.1 (task TASK-20261213-016):
//  1. VISIBLE PIN FILTER: a multi-part symbol returns the geometry of *every* part from
//     sch_SourcePin.getGeometry. Only pins the placed sub-part actually draws may be wired,
//     No-Connected or given a net name. Items carry an explicit `visiblePins` list.
//  2. GRID ALIGNMENT: component anchors and wire/label anchors snap to the 10-unit (10 mil)
//     schematic grid, so no object is off-grid (DRC NETOBJECTONGRID) and no jog is needed.
//  3. DATASHEET attribute: `item.datasheet` is written into the component business
//     properties as `Datasheet` (display off by default -> no extra text on the sheet).
//  4. EVIDENCE: LOG.components records the visible pin set actually routed per part.
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const GRID = 10;
const LOG = {
  engine: 'v1.2', pages: [], placed: 0, wires: 0, nc: 0, nets: 0, texts: 0,
  errors: [], unmatched: [], gridAdjusted: [], components: [],
};
const T = PAYLOAD.target;
const snap = (v) => Math.round(Number(v) / GRID) * GRID;

// resolve the real schematic/page names created by the reset step (by index)
{
  const schs = (await eda.dmt_Schematic.getAllSchematicsInfo()) || [];
  const sch = schs.find(s => !T.schematic || s.name === T.schematic) || schs[0];
  if (!sch) throw new Error('no schematic in project');
  T.schematic = sch.name;
  const pages = ((await eda.dmt_Schematic.getAllSchematicPagesInfo()) || [])
    .filter(p => p.parentSchematicUuid === sch.uuid)
    .sort((a, b) => (parseInt(String(a.name).replace(/\D/g, ''), 10) || 0) - (parseInt(String(b.name).replace(/\D/g, ''), 10) || 0));
  PAYLOAD.pages.forEach((p, i) => { if (pages[i]) p.name = pages[i].name; });
  LOG.pageOrder = pages.map(p => p.name);
}
const ctxOf = (page) => ({ projectId: T.project, schematicName: T.schematic, pageName: page.name });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

// approximate rendered width of a label (units); CJK ~1em, latin ~0.55em, size 10
function textWidth(s) {
  let w = 0;
  for (const ch of String(s)) {
    const c = ch.codePointAt(0);
    w += (c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) ? 10 : 5.5;
  }
  return w;
}

async function addText(ctx, text, x, y) {
  const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text, x, y });
  if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r && r.error));
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC:' + JSON.stringify(r && r.error));
  } catch (e) { LOG.errors.push('NC:' + e.message); }
}

async function placeComponent(ctx, item) {
  const lib = item.lib || SYS;
  const x = snap(item.x), y = snap(item.y);
  if (x !== item.x || y !== item.y) LOG.gridAdjusted.push(item.ref + ':' + item.x + ',' + item.y + '->' + x + ',' + y);
  const props = { Value: String(item.val == null ? '' : item.val) };
  if (item.datasheet) props.Datasheet = String(item.datasheet);
  const opts = {
    ...ctx, libraryUuid: lib, name: item.part, x, y,
    designator: item.designator || item.ref, properties: props,
  };
  if (item.subPart) opts.subPartName = item.subPart;
  if (item.rot) opts.rotation = item.rot;
  const r = await eda.sch_SourcePrimitiveComponent.add(opts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r && r.error)); return null; }
  LOG.placed++;
  return { pid: r.value.primitiveId, subPartName: r.value.subPartName, x, y };
}

// Keep only the pins the placed sub-part actually draws. For a single-part device the
// whole geometry is visible; for a multi-part device `visiblePins` is mandatory because
// getGeometry returns every part's pins.
function filterVisible(item, pins) {
  if (Array.isArray(item.visiblePins) && item.visiblePins.length) {
    const want = new Set(item.visiblePins.map(String));
    const kept = pins.filter(p => want.has(String(p.pinNumber)));
    const have = new Set(kept.map(p => String(p.pinNumber)));
    const missing = [...want].filter(n => !have.has(n));
    if (missing.length) LOG.errors.push(item.ref + ':VISIBLE-PIN-MISSING:' + missing.join(','));
    return { pins: kept, declared: [...want], dropped: pins.length - kept.length };
  }
  if (item.subPart) LOG.errors.push(item.ref + ':MULTIPART-WITHOUT-VISIBLE-PINS:' + item.subPart);
  return { pins, declared: null, dropped: 0 };
}

async function positionAttrs(ctx, pid, item, bbox) {
  // designator above the part, value below it: both left-aligned on the cell, with clearance
  const top = bbox ? bbox.maxY : item.y + 40;
  const x = bbox ? bbox.minX : item.x - 50;
  const sets = [
    { key: 'Designator', x, y: top + 30, visible: true },
    { key: 'Value', x, y: top + 16, visible: true },
  ];
  for (const s of sets) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.updateAttribute({
        ...ctx, primitiveId: pid, key: s.key, x: s.x, y: s.y, valueVisible: s.visible, keyVisible: false,
      });
      if (!r || !r.ok) LOG.errors.push(item.ref + ':' + s.key + ':' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push(item.ref + ':' + s.key + ':' + e.message); }
  }
  // hide Name/Description value text so it does not add clutter
  for (const key of ['Name', 'Description']) {
    try { await eda.sch_SourcePrimitiveComponent.updateAttribute({ ...ctx, primitiveId: pid, key, valueVisible: false }); } catch (e) { }
  }
}

// One horizontal stub from the pin to the net-label anchor, plus the label on the anchor.
// Both endpoints sit on the schematic grid, so no riser/jog is ever required.
async function routePin(ctx, pin, anchorX, anchorY, net, ref) {
  const pts = [[pin.x, pin.y], [anchorX, anchorY]];
  const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(net) });
  if (!w || !w.ok) { LOG.errors.push('WIRE:' + ref + '#' + pin.pinNumber + ':' + net + ':' + JSON.stringify(w && w.error)); return false; }
  LOG.wires++;
  const l = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(net), x: anchorX, y: anchorY, rotation: 0 });
  if (!l || !l.ok) { LOG.errors.push('LABEL:' + ref + '#' + pin.pinNumber + ':' + net + ':' + JSON.stringify(l && l.error)); return false; }
  LOG.nets++;
  return true;
}

async function routePins(ctx, item, pid, pins, netOf) {
  const groups = { left: [], right: [] };
  const ncPins = [];
  for (const p of pins) {
    const net = netOf(p);
    if (net === undefined) {
      if (item.skipUnmapped) continue;
      await setNC(ctx, pid, p.pinId);
      ncPins.push(String(p.pinNumber));
      LOG.unmatched.push(item.ref + '#' + p.pinNumber + ' ' + p.pinName);
      continue;
    }
    if (net === null || net === 'NC' || net === '') { await setNC(ctx, pid, p.pinId); ncPins.push(String(p.pinNumber)); continue; }
    const side = p.side === 'right' ? 'right' : p.side === 'left' ? 'left' : (p.x < item.x ? 'left' : 'right');
    (groups[side] || groups.left).push({ ...p, net });
  }
  const routed = [];
  for (const side of ['left', 'right']) {
    const list = groups[side];
    if (!list.length) continue;
    list.sort((a, b) => b.y - a.y);
    const left = side === 'left';
    for (const p of list) {
      const w = textWidth(p.net);
      // 30 units of clearance, then snap the anchor to the grid
      const anchorX = snap(left ? p.x - 30 - w : p.x + 30);
      if (left && anchorX < 30) { LOG.errors.push('ANCHOR-OFFSHEET:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      if (!left && anchorX + w > 1140) { LOG.errors.push('ANCHOR-OFFSHEET:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      const ok = await routePin(ctx, p, anchorX, p.y, p.net, item.ref);
      if (ok) routed.push({ pin: String(p.pinNumber), net: String(p.net) });
    }
  }
  return { routed, ncPins };
}

async function buildPage(page) {
  const ctx = ctxOf(page);
  const rec = { name: page.name, items: 0, nets: 0 };
  await addText(ctx, page.title, 60, 806);
  (page.notes || []).forEach((t, i) => addText(ctx, t, 60, 786 - i * 20));
  for (const block of page.blocks) {
    if (block.title) await addText(ctx, block.title, block.x, block.y + 34);
    for (const item of block.items) {
      const placed = await placeComponent(ctx, item);
      if (!placed) continue;
      rec.items++;
      const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: placed.pid });
      const all = (geo && geo.value) || [];
      if (!all.length) { LOG.errors.push(item.ref + ':NO-GEOMETRY'); continue; }
      const vis = filterVisible(item, all);
      const pins = vis.pins;
      if (!pins.length) { LOG.errors.push(item.ref + ':NO-VISIBLE-PIN'); continue; }
      const xs = pins.map(p => p.x), ys = pins.map(p => p.y);
      const bbox = { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
      await positionAttrs(ctx, placed.pid, item, bbox);

      const A = {};
      for (const k of Object.keys(item.pins || {})) A[k.toUpperCase()] = item.pins[k];
      const netOf = (p) => {
        for (const c of cands(p.pinName)) if (Object.prototype.hasOwnProperty.call(A, c)) return A[c];
        if (Object.prototype.hasOwnProperty.call(A, String(p.pinNumber))) return A[String(p.pinNumber)];
        return undefined;
      };
      const before = LOG.nets;
      const { routed, ncPins } = await routePins(ctx, item, placed.pid, pins, netOf);
      rec.nets += LOG.nets - before;
      LOG.components.push({
        ref: item.ref, part: item.part, subPart: item.subPart || null, page: page.name,
        x: placed.x, y: placed.y, geometryPins: all.length, visiblePins: pins.length,
        declared: vis.declared, dropped: vis.dropped, routed, nc: ncPins,
      });
    }
  }
  // page-level power symbols
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: snap(f.x), y: snap(f.y), rotation: 0 });
      if (!r || !r.ok) LOG.errors.push('FLAG:' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
  LOG.pages.push(rec);
}

for (let pi = 0; pi < PAYLOAD.pages.length; pi++) await buildPage(PAYLOAD.pages[pi]);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: T.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatched.length === 0;
return LOG;

