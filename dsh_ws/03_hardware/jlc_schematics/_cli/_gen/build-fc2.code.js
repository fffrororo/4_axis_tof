// AUTO-GENERATED build bundle (board=fc)
const PAYLOAD = {"target":{"project":"204b4ca4a0220958e5c47d627d00d6366cefd968542e399eca95add774ca98ca","schematic":"Schematic1"},"pages":[{"title":"STM32F405RGT6 飞控板 v1.1 P1  MCU 全部 64 引脚（U1:1 信号 / U1:2 电源）","notes":["U1 采用厂商多部件符号: U1:1 = 55 个信号脚, U1:2 = 9 个电源脚, 位号同为 U1, 网表合并为 64 脚。","电源脚: 1 VBAT / 19,32,48,64 VDD → 3V3 ; 13 VDDA → 3V3A ; 12 VSSA / 18,63 VSS → GND。","空置脚 PB2/PB3/PC14/PC15 显式 No-Connect；PA15/PB4 使用前关闭 JTAG, 仅保留 SWD。"],"blocks":[{"title":"U1 STM32F405RGT6 LQFP-64","x":300,"y":700,"w":520,"h":600,"items":[{"ref":"U1","part":"STM32F405RGT6","val":"STM32F405RGT6","w":360,"stub":64,"x":610,"pins":{"PA0":"NC","PA1":"COMP_EN","PA2":"USART2_TX","PA3":"USART2_RX","PA4":"SPI1_NSS","PA5":"SPI1_SCK","PA6":"SPI1_MISO","PA7":"SPI1_MOSI","PA8":"WS2812_DIN_MCU","PA9":"USART1_TX","PA10":"USART1_RX","PA11":"USB_DM","PA12":"USB_DP","PA13":"SWDIO","PA14":"SWCLK","PA15":"TOF_XSHUT_F","PB0":"TOF_XSHUT_R","PB1":"TOF_XSHUT_U","PB2":"NC","PB3":"NC","PB4":"TOF_INT_F","PB5":"PDB_PG","PB6":"I2C1_SCL","PB7":"I2C1_SDA","PB8":"TOF_XSHUT_D","PB9":"NC","PB10":"IMU_INT1","PB11":"TIME_SYNC","PB12":"FLASH_CS","PB13":"SPI2_SCK","PB14":"SPI2_MISO","PB15":"SPI2_MOSI","PC0":"VBAT_SENSE","PC1":"USB_VBUS_SENSE","PC2":"TOF_PWR_EN","PC3":"TCA_RESET","PC4":"TOF_XSHUT_B","PC5":"TOF_XSHUT_L","PC6":"ESC_PWM1_MCU","PC7":"ESC_PWM2_MCU","PC8":"ESC_PWM3_MCU","PC9":"ESC_PWM4_MCU","PC10":"COMP_RESET","PC11":"INA226_ALERT","PC12":"UART5_TX","PC13":"BUZZER_CTL","PC14":"NC","PC15":"NC","PD2":"UART5_RX","PH0":"HSE_IN","PH1":"HSE_OUT","NRST":"NRST","BOOT0":"BOOT0","VCAP_1":"VCAP1","VCAP_2":"VCAP2","VBAT":"3V3","VDD":"3V3","VSS":"GND","VDDA":"3V3A","VSSA":"GND"},"y":470,"cellW":660,"cellH":620,"subPart":"STM32F405RGT6.1"}]}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"3V3A","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P1"},{"title":"STM32F405RGT6 飞控板 v1.1 P2  MCU 电源脚 / VDD-VDDA-VBAT 去耦","notes":["U1:2 为同一器件 U1 的电源部件（与 P1 的 U1:1 共用位号, 网表合并为 64 脚）。","电源分配: 1 VBAT / 19,32,48,64 VDD → 3V3 ; 13 VDDA → 3V3A ; 12 VSSA / 18,63 VSS → GND。","去耦: VDD 4 路各 100 nF + 10 µF ; VDDA 100 nF + 1 µF ; VBAT 100 nF。"],"blocks":[{"title":"U1:2 电源部件 + 去耦","x":40,"y":700,"w":1090,"items":[{"ref":"U1:2","part":"STM32F405RGT6","val":"STM32F405RGT6","w":360,"stub":64,"x":230,"pins":{"VBAT":"3V3","VDD":"3V3","VSS":"GND","VDDA":"3V3A","VSSA":"GND"},"designator":"U1","subPart":"STM32F405RGT6.2","skipUnmapped":true,"y":690,"cellW":380,"cellH":260},{"ref":"C6","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":130,"y":470,"cellW":270,"cellH":200},{"ref":"C7","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":400,"y":470,"cellW":270,"cellH":200},{"ref":"C8","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":670,"y":470,"cellW":270,"cellH":200},{"ref":"C9","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":470,"cellW":270,"cellH":200},{"ref":"C10","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":130,"y":270,"cellW":270,"cellH":200},{"ref":"C11","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":400,"y":270,"cellW":270,"cellH":200},{"ref":"C12","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":670,"y":270,"cellW":270,"cellH":200},{"ref":"C13","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":270,"cellW":270,"cellH":200}],"h":640}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"3V3A","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P2"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  MCU 最小系统 / HSE / 复位 / BOOT0 / SWD / 去耦","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"Y1","part":"8MHz5032(2p)18pF±20ppm","val":"8MHz 18pF","w":80,"stub":30,"pins":{"1":"HSE_IN","2":"HSE_OUT"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"C1","part":"C0603","val":"18pF","w":60,"stub":30,"pins":{"1":"HSE_IN","2":"GND"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"C2","part":"C0603","val":"18pF","w":60,"stub":30,"pins":{"1":"HSE_OUT","2":"GND"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"R1","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"NRST"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"C3","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"NRST","2":"GND"},"x":580,"y":604,"cellW":360,"cellH":96},{"ref":"SW1","part":"BUTTON6*6*4.3","val":"NRST KEY","w":100,"stub":30,"pins":{"1":"NRST","2":"GND","3":"NRST","4":"GND","5":"NRST","6":"GND"},"x":585,"y":418,"cellW":1090,"cellH":190},{"ref":"R2","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"BOOT0","2":"GND"},"x":220,"y":318,"cellW":360,"cellH":96},{"ref":"JP1","part":"HX-1.25-2AWB","val":"BOOT0 JUMPER","w":100,"stub":30,"pins":{"1":"BOOT0","2":"3V3","3":"NC","4":"NC"},"x":580,"y":318,"cellW":360,"cellH":96},{"ref":"C4","part":"C0603","val":"2.2uF","w":60,"stub":30,"pins":{"1":"VCAP1","2":"GND"},"x":940,"y":318,"cellW":360,"cellH":96},{"ref":"C5","part":"C0603","val":"2.2uF","w":60,"stub":30,"pins":{"1":"VCAP2","2":"GND"},"x":220,"y":222,"cellW":360,"cellH":96}],"h":604}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P3"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  MCU 最小系统 / HSE / 复位 / BOOT0 / SWD / 去耦","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J1","part":"HX-1.25-4ALB","val":"SWD 4P","w":120,"stub":30,"pins":{"1":"3V3","2":"SWDIO","3":"SWCLK","4":"GND","5":"NC","6":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190}],"h":220}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P4"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J2","part":"HX-1.25-2AWB","val":"5V IN 2P","w":110,"stub":30,"pins":{"1":"FC_5V","2":"GND","3":"NC","4":"NC"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"D1","part":"SS54","val":"SS54 (USB OR)","w":70,"stub":30,"pins":{"C":"5V_OR","A":"USB_VBUS"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"D2","part":"SS54","val":"SS54 (PDB OR)","w":70,"stub":30,"pins":{"C":"5V_OR","A":"FC_5V"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"C14","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"5V_OR","2":"GND"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"U2","part":"TPS6282533DMQR","val":"TPS6282533","w":160,"stub":32,"pins":{"VIN":"5V_OR","EN":"5V_OR","FB":"FB3V3","SW":"SW3V3","GND":"GND","PG":"3V3_PG"},"x":585,"y":418,"cellW":1090,"cellH":190},{"ref":"L1","part":"1uH","val":"1uH","w":80,"stub":30,"pins":{"1":"SW3V3","2":"3V3"},"x":220,"y":318,"cellW":360,"cellH":96},{"ref":"R3","part":"R0603","val":"45.3k","w":60,"stub":30,"pins":{"1":"3V3","2":"FB3V3"},"x":580,"y":318,"cellW":360,"cellH":96},{"ref":"R4","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"FB3V3","2":"GND"},"x":940,"y":318,"cellW":360,"cellH":96},{"ref":"C15","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":220,"y":222,"cellW":360,"cellH":96},{"ref":"C16","part":"C0603","val":"22uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":580,"y":222,"cellW":360,"cellH":96},{"ref":"TP1","part":"TP-红色测试点","val":"3V3","w":55,"stub":25,"pins":{"1":"3V3"},"x":940,"y":222,"cellW":360,"cellH":96}],"h":604}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P5"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U3","part":"TPS7A2033PDBV","val":"TPS7A2033","w":160,"stub":32,"pins":{"IN":"3V3","EN":"3V3","OUT":"3V3A","GND":"GND","NC":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"C17","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C18","part":"C0603","val":"1uF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"TP2","part":"TP-红色测试点","val":"3V3A","w":55,"stub":25,"pins":{"1":"3V3A"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"U4","part":"TPS22918DBVR","val":"TPS22918","w":170,"stub":32,"pins":{"VIN":"3V3","ON":"TOF_PWR_EN","VOUT":"3V3_TOF","CT":"TOF_CT","QOD":"GND","GND":"GND"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"R5","part":"R0603","val":"100k","w":60,"stub":30,"pins":{"1":"TOF_PWR_EN","2":"GND"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C19","part":"C0603","val":"1nF","w":60,"stub":30,"pins":{"1":"TOF_CT","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"C20","part":"C0603","val":"10uF","w":60,"stub":30,"pins":{"1":"3V3_TOF","2":"GND"},"x":940,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P6"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"TP3","part":"TP-红色测试点","val":"3V3_TOF","w":55,"stub":25,"pins":{"1":"3V3_TOF"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"F1","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF0"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"C21","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF0","2":"GND"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"F2","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF1"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"C22","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF1","2":"GND"},"x":580,"y":604,"cellW":360,"cellH":96},{"ref":"F3","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF2"},"x":940,"y":604,"cellW":360,"cellH":96},{"ref":"C23","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF2","2":"GND"},"x":220,"y":508,"cellW":360,"cellH":96},{"ref":"F4","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF3"},"x":580,"y":508,"cellW":360,"cellH":96},{"ref":"C24","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF3","2":"GND"},"x":940,"y":508,"cellW":360,"cellH":96},{"ref":"F5","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF4"},"x":220,"y":412,"cellW":360,"cellH":96},{"ref":"C25","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF4","2":"GND"},"x":580,"y":412,"cellW":360,"cellH":96},{"ref":"F6","part":"0603L010/33V","val":"100mA","w":70,"stub":25,"pins":{"1":"3V3_TOF","2":"3V3_TOF5"},"x":940,"y":412,"cellW":360,"cellH":96},{"ref":"C26","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF5","2":"GND"},"x":220,"y":316,"cellW":360,"cellH":96}],"h":510}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P7"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  I2C1 主总线 / TCA9548A 通道分配 / 上拉与 ESD","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U5","part":"TCA9548APWR","val":"TCA9548APWR","w":330,"stub":36,"pins":{"VCC":"3V3","GND":"GND","A0":"GND","A1":"GND","A2":"GND","RESET#":"TCA_RESET","SDA":"I2C1_SDA","SCL":"I2C1_SCL","SD0":"I2C_CH0_SDA","SC0":"I2C_CH0_SCL","SD1":"I2C_CH1_SDA","SC1":"I2C_CH1_SCL","SD2":"I2C_CH2_SDA","SC2":"I2C_CH2_SCL","SD3":"I2C_CH3_SDA","SC3":"I2C_CH3_SCL","SD4":"I2C_CH4_SDA","SC4":"I2C_CH4_SCL","SD5":"I2C_CH5_SDA","SC5":"I2C_CH5_SCL","SD6":"NC","SC6":"NC","SD7":"NC","SC7":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R6","part":"R0603","val":"1.5k","w":60,"stub":30,"pins":{"1":"3V3","2":"I2C1_SDA"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"R7","part":"R0603","val":"1.5k","w":60,"stub":30,"pins":{"1":"3V3","2":"I2C1_SCL"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"R8","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"TCA_RESET"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"R9","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"INA226_ALERT"},"x":220,"y":414,"cellW":360,"cellH":96},{"ref":"R10","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3","2":"PDB_PG"},"x":580,"y":414,"cellW":360,"cellH":96},{"ref":"C27","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":940,"y":414,"cellW":360,"cellH":96},{"ref":"D3","part":"TPD4E05U06DQAR_C125795","val":"TPD4E05U06","w":130,"stub":30,"pins":{"D1+":"I2C1_SDA","D1-":"GND","D2+":"I2C1_SCL","D2-":"GND","GND":"GND","NC":"NC"},"x":585,"y":228,"cellW":1090,"cellH":190}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P8"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  I2C1 主总线 / TCA9548A 通道分配 / 上拉与 ESD","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"TP10","part":"TP-红色测试点","val":"SDA","w":55,"stub":25,"pins":{"1":"I2C1_SDA"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"TP11","part":"TP-红色测试点","val":"SCL","w":55,"stub":25,"pins":{"1":"I2C1_SCL"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"TP12","part":"TP-红色测试点","val":"TOF_INT_F","w":65,"stub":25,"pins":{"1":"TOF_INT_F"},"x":940,"y":700,"cellW":360,"cellH":96}],"h":126}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P9"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J4","part":"HX-1.25-6AWB","val":"TOF_CH0 L5CX TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF0","2":"GND","3":"I2C_CH0_SDA","4":"I2C_CH0_SCL","5":"TOF_XSHUT_F","6":"TOF_INT_F","7":"NC","8":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R11","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF0","2":"TOF_XSHUT_F"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C28","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF0","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"J5","part":"HX-1.25-6AWB","val":"TOF_CH1 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF1","2":"GND","3":"I2C_CH1_SDA","4":"I2C_CH1_SCL","5":"TOF_XSHUT_B","6":"TOF_INT_B","7":"NC","8":"NC"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"R12","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF1","2":"TOF_XSHUT_B"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C29","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF1","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"TP5","part":"TP-红色测试点","val":"INT_B","w":55,"stub":25,"pins":{"1":"TOF_INT_B"},"x":940,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P10"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J6","part":"HX-1.25-6AWB","val":"TOF_CH2 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF2","2":"GND","3":"I2C_CH2_SDA","4":"I2C_CH2_SCL","5":"TOF_XSHUT_L","6":"TOF_INT_L","7":"NC","8":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R13","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF2","2":"TOF_XSHUT_L"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C30","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF2","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"TP6","part":"TP-红色测试点","val":"INT_L","w":55,"stub":25,"pins":{"1":"TOF_INT_L"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"J7","part":"HX-1.25-6AWB","val":"TOF_CH3 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF3","2":"GND","3":"I2C_CH3_SDA","4":"I2C_CH3_SCL","5":"TOF_XSHUT_R","6":"TOF_INT_R","7":"NC","8":"NC"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"R14","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF3","2":"TOF_XSHUT_R"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C31","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF3","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"TP7","part":"TP-红色测试点","val":"INT_R","w":55,"stub":25,"pins":{"1":"TOF_INT_R"},"x":940,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P11"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J8","part":"HX-1.25-6AWB","val":"TOF_CH4 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF4","2":"GND","3":"I2C_CH4_SDA","4":"I2C_CH4_SCL","5":"TOF_XSHUT_U","6":"TOF_INT_U","7":"NC","8":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R15","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF4","2":"TOF_XSHUT_U"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C32","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF4","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"TP8","part":"TP-红色测试点","val":"INT_U","w":55,"stub":25,"pins":{"1":"TOF_INT_U"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"J9","part":"HX-1.25-6AWB","val":"TOF_CH5 L1X TBD","w":160,"stub":30,"pins":{"1":"3V3_TOF5","2":"GND","3":"I2C_CH5_SDA","4":"I2C_CH5_SCL","5":"TOF_XSHUT_D","6":"TOF_INT_D","7":"NC","8":"NC"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"R16","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"3V3_TOF5","2":"TOF_XSHUT_D"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C33","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3_TOF5","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"TP9","part":"TP-红色测试点","val":"INT_D","w":55,"stub":25,"pins":{"1":"TOF_INT_D"},"x":940,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P12"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U6","part":"ICM-42688-P","val":"ICM-42688-P","w":420,"stub":36,"pins":{"AP_SDO/AP_AD0":"SPI1_MISO","RESV":"NC","INT1/INT":"IMU_INT1","VDDIO":"3V3","GND":"GND","VDD":"3V3A","INT2/FSYNC/CLKIN":"NC","AP_CS":"SPI1_NSS","AP_SCL/AP_SCLK":"SPI1_SCK","AP_SDA/AP_SDIO/AP_SDI":"SPI1_MOSI"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"C34","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3A","2":"GND"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"C35","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"3V3","2":"GND"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"U7","part":"BMP390","val":"BMP390","w":170,"stub":32,"pins":{"VDDIO":"3V3","VDD":"3V3A","VSS":"GND","SCK":"I2C1_SCL","SDI":"I2C1_SDA","SDO":"GND","CSB":"3V3","INT":"NC"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"C36","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3A","2":"GND"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"C37","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96}],"h":602}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P13"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"U8","part":"W25Q128JVSIQ","val":"W25Q128JVSIQ","w":240,"stub":32,"pins":{"CS#":"FLASH_CS","DO":"SPI2_MISO","IO2":"3V3","GND":"GND","DI":"SPI2_MOSI","CLK":"SPI2_SCK","IO3":"3V3","VCC":"3V3"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"C38","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"3V3","2":"GND"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"J10","part":"TypeC-16PIN","val":"USB-C 16P","w":200,"stub":32,"pins":{"GND":"GND","VBUS":"USB_VBUS","SBU2":"NC","CC1":"USB_CC1","DN2":"USB_DM","DP1":"USB_DP","DN1":"USB_DM","DP2":"USB_DP","SBU1":"NC","CC2":"USB_CC2","SHELL":"GND"},"x":585,"y":324,"cellW":1090,"cellH":190},{"ref":"U9","part":"USBLC6-2SC6","val":"USBLC6-2SC6","w":180,"stub":30,"pins":{"I/O1":"USB_DM","GND":"GND","I/O2":"USB_DP","VBUS":"USB_VBUS"},"x":220,"y":224,"cellW":360,"cellH":96},{"ref":"R17","part":"R0603","val":"5.1k","w":60,"stub":30,"pins":{"1":"USB_CC1","2":"GND"},"x":580,"y":224,"cellW":360,"cellH":96},{"ref":"R18","part":"R0603","val":"5.1k","w":60,"stub":30,"pins":{"1":"USB_CC2","2":"GND"},"x":940,"y":224,"cellW":360,"cellH":96},{"ref":"R19","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"USB_VBUS","2":"USB_VBUS_SENSE"},"x":220,"y":128,"cellW":360,"cellH":96},{"ref":"R20","part":"R0603","val":"10k","w":60,"stub":30,"pins":{"1":"USB_VBUS_SENSE","2":"GND"},"x":580,"y":128,"cellW":360,"cellH":96}],"h":698}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P14"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"C39","part":"C0603","val":"100nF","w":60,"stub":30,"pins":{"1":"USB_VBUS_SENSE","2":"GND"},"x":220,"y":700,"cellW":360,"cellH":96}],"h":126}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P15"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J11","part":"HX-1.25-4ALB","val":"DEBUG USART1","w":140,"stub":30,"pins":{"1":"3V3","2":"USART1_TX","3":"USART1_RX","4":"GND","5":"NC","6":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"J12","part":"HX-1.25-4ALB","val":"ELRS USART2","w":140,"stub":30,"pins":{"1":"5V_OR","2":"USART2_RX","3":"USART2_TX","4":"GND","5":"NC","6":"NC"},"x":585,"y":420,"cellW":1090,"cellH":190},{"ref":"J13","part":"HX-1.25-8AWB","val":"COMPANION 8P","w":190,"stub":30,"pins":{"1":"GND","2":"GND","3":"UART5_TX","4":"UART5_RX","5":"TIME_SYNC","6":"COMP_RESET","7":"COMP_EN","8":"NC","9":"NC","10":"NC"},"x":585,"y":230,"cellW":1090,"cellH":190}],"h":600}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P16"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"J14","part":"HX-1.25-8AWB","val":"PDB 8P","w":190,"stub":30,"pins":{"1":"GND","2":"GND","3":"I2C1_SDA","4":"I2C1_SCL","5":"INA226_ALERT","6":"VBAT_SENSE","7":"PDB_PG","8":"COMP_EN","9":"NC","10":"NC"},"x":585,"y":610,"cellW":1090,"cellH":190},{"ref":"R21","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM1_MCU","2":"ESC_PWM1"},"x":220,"y":510,"cellW":360,"cellH":96},{"ref":"J15","part":"HX-1.25-2AWB","val":"PWM1 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM1","2":"GND","3":"NC","4":"NC"},"x":580,"y":510,"cellW":360,"cellH":96},{"ref":"TP13","part":"TP-红色测试点","val":"M1","w":55,"stub":25,"pins":{"1":"ESC_PWM1"},"x":940,"y":510,"cellW":360,"cellH":96},{"ref":"R22","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM2_MCU","2":"ESC_PWM2"},"x":220,"y":414,"cellW":360,"cellH":96},{"ref":"J16","part":"HX-1.25-2AWB","val":"PWM2 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM2","2":"GND","3":"NC","4":"NC"},"x":580,"y":414,"cellW":360,"cellH":96},{"ref":"TP14","part":"TP-红色测试点","val":"M2","w":55,"stub":25,"pins":{"1":"ESC_PWM2"},"x":940,"y":414,"cellW":360,"cellH":96},{"ref":"R23","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM3_MCU","2":"ESC_PWM3"},"x":220,"y":318,"cellW":360,"cellH":96},{"ref":"J17","part":"HX-1.25-2AWB","val":"PWM3 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM3","2":"GND","3":"NC","4":"NC"},"x":580,"y":318,"cellW":360,"cellH":96},{"ref":"TP15","part":"TP-红色测试点","val":"M3","w":55,"stub":25,"pins":{"1":"ESC_PWM3"},"x":940,"y":318,"cellW":360,"cellH":96},{"ref":"R24","part":"R0603","val":"33R","w":60,"stub":28,"pins":{"1":"ESC_PWM4_MCU","2":"ESC_PWM4"},"x":220,"y":222,"cellW":360,"cellH":96},{"ref":"J18","part":"HX-1.25-2AWB","val":"PWM4 OUT","w":110,"stub":28,"pins":{"1":"ESC_PWM4","2":"GND","3":"NC","4":"NC"},"x":580,"y":222,"cellW":360,"cellH":96},{"ref":"TP16","part":"TP-红色测试点","val":"M4","w":55,"stub":25,"pins":{"1":"ESC_PWM4"},"x":940,"y":222,"cellW":360,"cellH":96}],"h":604}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P17"},{"title":"STM32F405RGT6 飞控板 v1.1 PX  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812","notes":["本页器件与 P1 的 MCU 及各页之间通过同名网络连接；跨页网络一律使用网络标签。","未冻结器件保持 TBD 标注；通用无源件的封装须在 BOM 冻结时按具体料号复核。"],"blocks":[{"title":"","x":40,"y":700,"w":1090,"items":[{"ref":"BZ1","part":"buzzer","val":"5V BUZZER","w":90,"stub":28,"pins":{"+":"5V_OR","-":"BUZZ_N"},"x":220,"y":700,"cellW":360,"cellH":96},{"ref":"Q1","part":"2N7002","val":"2N7002","w":80,"stub":28,"pins":{"G":"BUZZ_G","D":"BUZZ_N","S":"GND"},"x":580,"y":700,"cellW":360,"cellH":96},{"ref":"R25","part":"R0603","val":"100R","w":60,"stub":28,"pins":{"1":"BUZZER_CTL","2":"BUZZ_G"},"x":940,"y":700,"cellW":360,"cellH":96},{"ref":"R26","part":"R0603","val":"100k","w":60,"stub":28,"pins":{"1":"BUZZ_G","2":"GND"},"x":220,"y":604,"cellW":360,"cellH":96},{"ref":"R27","part":"R0603","val":"330R","w":60,"stub":28,"pins":{"1":"WS2812_DIN_MCU","2":"WS2812_DIN"},"x":580,"y":604,"cellW":360,"cellH":96},{"ref":"LED1","part":"WS2812B","val":"WS2812B","w":110,"stub":28,"pins":{"VDD":"5V_OR","DIN":"WS2812_DIN","DOUT":"NC","GND":"GND"},"x":940,"y":604,"cellW":360,"cellH":96},{"ref":"C40","part":"C0603","val":"100nF","w":60,"stub":25,"pins":{"1":"5V_OR","2":"GND"},"x":220,"y":508,"cellW":360,"cellH":96}],"h":318}],"flags":[{"type":"Power","net":"3V3","x":1120,"y":720},{"type":"Power","net":"5V","x":1120,"y":665},{"type":"Ground","net":"GND","x":1120,"y":610}],"name":"P18"}]};
// ===== DSH schematic layout engine v2 (JLC EDA Pro CLI Source API) =====
// Data-driven, non-overlapping-text layout:
//  - components placed in explicit grid cells
//  - designator/value placed above each part with clearance
//  - per-pin nets routed to staggered label lanes (2 columns, 20-unit rows) when dense
//  - every net label positioned explicitly via addNetLabel (LEFT_BOTTOM, rot 0)
const SYS = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { pages: [], placed: 0, wires: 0, nc: 0, nets: 0, texts: 0, errors: [], unmatched: [] };
const T = PAYLOAD.target;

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
  const opts = {
    ...ctx, libraryUuid: lib, name: item.part, x: item.x, y: item.y,
    designator: item.designator || item.ref,
  };
  if (item.subPart) opts.subPartName = item.subPart;
  if (item.rot) opts.rotation = item.rot;
  if (item.val != null) opts.properties = { Value: String(item.val) };
  const r = await eda.sch_SourcePrimitiveComponent.add(opts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r && r.error)); return null; }
  LOG.placed++;
  return { pid: r.value.primitiveId, subPartName: r.value.subPartName };
}

async function positionAttrs(ctx, pid, item, bbox) {
  // designator above the part, value below it: both left-aligned on the cell, with clearance
  const top = bbox ? bbox.maxY : item.y + 40;
  const bottom = bbox ? bbox.minY : item.y - 40;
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
  void bottom;
}

// route one pin to a label anchor; returns the anchor point
async function routeTo(ctx, pin, anchorX, anchorY, net) {
  // snap to the 5-unit grid: net objects off grid raise NETOBJECTONGRID in DRC
  anchorX = Math.round(anchorX / 5) * 5;
  anchorY = Math.round(anchorY / 5) * 5;
  const pts = [[pin.x, pin.y]];
  if (Math.abs(pin.y - anchorY) < 0.001) {
    pts.push([anchorX, anchorY]);
  } else {
    const riserX = pin.x + (anchorX > pin.x ? 20 : -20);
    pts.push([riserX, pin.y]);
    pts.push([riserX, anchorY]);
    pts.push([anchorX, anchorY]);
  }
  const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(net) });
  if (!w || !w.ok) { LOG.errors.push('WIRE:' + net + ':' + JSON.stringify(w && w.error)); return false; }
  LOG.wires++;
  const l = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(net), x: anchorX, y: anchorY, rotation: 0 });
  if (!l || !l.ok) { LOG.errors.push('LABEL:' + net + ':' + JSON.stringify(l && l.error)); return false; }
  LOG.nets++;
  return true;
}

async function routePins(ctx, item, pid, pins, netOf) {
  const groups = { left: [], right: [] };
  for (const p of pins) {
    const net = netOf(p);
    if (net === undefined) { if (item.skipUnmapped) continue; await setNC(ctx, pid, p.pinId); LOG.unmatched.push(item.ref + '#' + p.pinNumber + ' ' + p.pinName); continue; }
    if (net === null || net === 'NC' || net === '') { await setNC(ctx, pid, p.pinId); continue; }
    const side = p.side === 'right' ? 'right' : p.side === 'left' ? 'left' : (p.x < item.x ? 'left' : 'right');
    (groups[side] || groups.left).push({ ...p, net });
  }
  for (const side of ['left', 'right']) {
    const list = groups[side];
    if (!list.length) continue;
    list.sort((a, b) => b.y - a.y);
    const n = list.length;
    const left = side === 'left';
    const tipX = left ? Math.min(...list.map(p => p.x)) : Math.max(...list.map(p => p.x));
    const maxW = Math.max(...list.map(p => textWidth(p.net)));

    if (n > 0) {
      // single-row stubs, long enough that the label clears the pin
      for (const p of list) {
        const w = textWidth(p.net);
        const anchorX = left ? p.x - 30 - w : p.x + 30;
        await routeTo(ctx, p, anchorX, p.y, p.net);
      }
      continue;
    }
    // dense: one label row per net at 20-unit pitch, routed through per-pin risers.
    // Risers get unique x (4 units apart) so no two vertical segments are collinear
    // (collinear segments of different nets are electrically merged by the editor).
    const spanTop = list[0].y, spanBottom = list[n - 1].y;
    const laneSpan = (n - 1) * 20;
    const mid = (spanTop + spanBottom) / 2;
    // Offset lane rows by 5 units: pin rows sit on a 10-unit grid, so a lane at
    // 5 mod 10 can never be collinear with another pin's horizontal stub.
    const laneTop = mid + laneSpan / 2 + 5;
    const riserGap = 4;
    const riserSpan = 20 + riserGap * (n - 1);
    const laneEdge = left ? tipX - riserSpan - 15 : tipX + riserSpan + 15;
    for (let i = 0; i < n; i++) {
      const p = list[i];
      const laneY = laneTop - i * 20;
      const w = textWidth(p.net);
      const anchorX = left ? laneEdge - w : laneEdge;
      if (left && anchorX < 40) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      if (!left && anchorX + w > 1130) { LOG.errors.push('LANE-OVERFLOW:' + item.ref + '#' + p.pinNumber + ':' + p.net); continue; }
      // route: pin -> riser (unique x) -> lane row -> anchor
      const riserX = left ? tipX - 20 - riserGap * i : tipX + 20 + riserGap * i;
      const pts = [[p.x, p.y], [riserX, p.y], [riserX, laneY], [anchorX, laneY]];
      const wres = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: pts, net: String(p.net) });
      if (!wres || !wres.ok) { LOG.errors.push('WIRE:' + p.net + ':' + JSON.stringify(wres && wres.error)); continue; }
      LOG.wires++;
      const lres = await eda.sch_SourcePrimitiveAttribute.addNetLabel({ ...ctx, net: String(p.net), x: anchorX, y: laneY, rotation: 0 });
      if (!lres || !lres.ok) { LOG.errors.push('LABEL:' + p.net + ':' + JSON.stringify(lres && lres.error)); continue; }
      LOG.nets++;
    }
  }
}

async function buildPage(page, pageIndex) {
  const ctx = ctxOf(page);
  // Per-page x offset: the editor's label lookup resolves wire endpoints by coordinate,
  // and every page reuses this grid, so identical coordinates across pages alias.
  // A unique offset per page keeps each page's geometry disjoint.
  const DX = 0; // keep every object on the editor grid (NETOBJECTONGRID)
  const rec = { name: page.name, items: 0, nets: 0, dx: DX };
  // title + notes in a reserved band at the top
  await addText(ctx, page.title, 60 + DX, 806);
  (page.notes || []).forEach((t, i) => addText(ctx, t, 60 + DX, 786 - i * 20));
  for (const block of page.blocks) {
    if (block.title) await addText(ctx, block.title, block.x + DX, block.y + 34);
    for (const item of block.items) {
      const placed = await placeComponent(ctx, { ...item, x: item.x + DX });
      if (!placed) continue;
      rec.items++;
      const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: placed.pid });
      const pins = (geo && geo.value) || [];
      if (!pins.length) { LOG.errors.push(item.ref + ':NO-GEOMETRY'); continue; }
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
      await routePins(ctx, item, placed.pid, pins, netOf);
      rec.nets += LOG.nets - before;
    }
  }
  // page-level power symbols
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x + DX, y: f.y, rotation: 0 });
      if (!r || !r.ok) LOG.errors.push('FLAG:' + JSON.stringify(r && r.error));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
  LOG.pages.push(rec);
}

for (let pi = 0; pi < PAYLOAD.pages.length; pi++) await buildPage(PAYLOAD.pages[pi], pi);
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: T.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatched.length === 0;
return LOG;







