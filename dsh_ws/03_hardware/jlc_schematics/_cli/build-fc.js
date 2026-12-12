const TARGET = { project: '204b4ca4a0220958e5c47d627d00d6366cefd968542e399eca95add774ca98ca', schematic: 'Schematic1' };
// ===== F405 flight controller reference schematic data (6 pages) =====


const MCU_PINS = {
  'PA0': 'NC', 'PA1': 'COMP_EN', 'PA2': 'USART2_TX', 'PA3': 'USART2_RX',
  'PA4': 'SPI1_NSS', 'PA5': 'SPI1_SCK', 'PA6': 'SPI1_MISO', 'PA7': 'SPI1_MOSI',
  'PA8': 'WS2812_DIN_MCU', 'PA9': 'USART1_TX', 'PA10': 'USART1_RX',
  'PA11': 'USB_DM', 'PA12': 'USB_DP', 'PA13': 'SWDIO', 'PA14': 'SWCLK', 'PA15': 'TOF_XSHUT_F',
  'PB0': 'TOF_XSHUT_R', 'PB1': 'TOF_XSHUT_U', 'PB2': 'NC', 'PB3': 'NC', 'PB4': 'TOF_INT_F',
  'PB5': 'PDB_PG', 'PB6': 'I2C1_SCL', 'PB7': 'I2C1_SDA', 'PB8': 'TOF_XSHUT_D', 'PB9': 'NC',
  'PB10': 'IMU_INT1', 'PB11': 'TIME_SYNC', 'PB12': 'FLASH_CS', 'PB13': 'SPI2_SCK',
  'PB14': 'SPI2_MISO', 'PB15': 'SPI2_MOSI',
  'PC0': 'VBAT_SENSE', 'PC1': 'USB_VBUS_SENSE', 'PC2': 'TOF_PWR_EN', 'PC3': 'TCA_RESET',
  'PC4': 'TOF_XSHUT_B', 'PC5': 'TOF_XSHUT_L', 'PC6': 'ESC_PWM1_MCU', 'PC7': 'ESC_PWM2_MCU',
  'PC8': 'ESC_PWM3_MCU', 'PC9': 'ESC_PWM4_MCU', 'PC10': 'COMP_RESET', 'PC11': 'INA226_ALERT',
  'PC12': 'UART5_TX', 'PC13': 'BUZZER_CTL', 'PC14': 'NC', 'PC15': 'NC', 'PD2': 'UART5_RX',
  'PH0': 'HSE_IN', 'PH1': 'HSE_OUT', 'NRST': 'NRST', 'BOOT0': 'BOOT0',
  'VCAP_1': 'VCAP1', 'VCAP_2': 'VCAP2',
  'VBAT': '3V3', 'VDD': '3V3', 'VSS': 'GND', 'VDDA': '3V3A', 'VSSA': 'GND'
};

const PAGES = [
  // ---------------- P1 ----------------
  {
    name: 'P1',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P1  MCU 最小系统 / HSE / 复位 / BOOT0 / SWD / 去耦', x: 70, y: 806 },
      { t: '注: PB2/PB3/PC14/PC15 空置并显式 No-Connect；PA15/PB4 使用前关闭 JTAG，仅保留 SWD。', x: 70, y: 782 },
      { t: '注: VDD 4 路各配 100 nF + 10 uF 体电容；VDDA 由 3V3A 供电，配 100 nF + 1 uF。', x: 70, y: 760 }
    ],
    blocks: [
      { y: 430, x0: 140, title: 'U1  STM32F405RGT6  LQFP-64', titleDy: 262,
        items: [ { ref: 'U1', part: 'STM32F405RGT6', val: 'STM32F405RGT6', w: 360, stub: 64, x: 320, pins: MCU_PINS } ] },
      { y: 750, x0: 680, title: 'HSE 8 MHz', titleDy: 52,
        items: [
          { ref: 'Y1', part: '8MHz5032(2p)18pF±20ppm', val: '8MHz 18pF', w: 80, stub: 30, pins: { '1': 'HSE_IN', '2': 'HSE_OUT' } },
          { ref: 'C1', part: 'C0603', val: '18pF', w: 60, stub: 30, pins: { '1': 'HSE_IN', '2': 'GND' } },
          { ref: 'C2', part: 'C0603', val: '18pF', w: 60, stub: 30, pins: { '1': 'HSE_OUT', '2': 'GND' } }
        ] },
      { y: 660, x0: 680, title: 'NRST 复位', titleDy: 52,
        items: [
          { ref: 'R1', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'NRST' } },
          { ref: 'C3', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': 'NRST', '2': 'GND' } },
          { ref: 'SW1', part: 'BUTTON6*6*4.3', val: 'NRST KEY', w: 100, stub: 30,
            pins: { '1': 'NRST', '3': 'NRST', '5': 'NRST', '2': 'GND', '4': 'GND', '6': 'GND' } }
        ] },
      { y: 570, x0: 680, title: 'BOOT0', titleDy: 50,
        items: [
          { ref: 'R2', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'BOOT0', '2': 'GND' } },
          { ref: 'JP1', part: 'HX-1.25-2AWB', val: 'BOOT0 JUMPER', w: 100, stub: 30, pins: { '1': 'BOOT0', '2': '3V3', '3': 'NC', '4': 'NC' } }
        ] },
      { y: 490, x0: 680, title: 'VCAP', titleDy: 48,
        items: [
          { ref: 'C4', part: 'C0603', val: '2.2uF', w: 60, stub: 30, pins: { '1': 'VCAP1', '2': 'GND' } },
          { ref: 'C5', part: 'C0603', val: '2.2uF', w: 60, stub: 30, pins: { '1': 'VCAP2', '2': 'GND' } }
        ] },
      { y: 410, x0: 680, title: 'VDD 去耦', titleDy: 48,
        items: [
          { ref: 'C6', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C7', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C8', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C9', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C10', part: 'C0603', val: '10uF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } }
        ] },
      { y: 330, x0: 680, title: 'VDDA / VBAT', titleDy: 48,
        items: [
          { ref: 'C11', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3A', '2': 'GND' } },
          { ref: 'C12', part: 'C0603', val: '1uF', w: 60, stub: 30, pins: { '1': '3V3A', '2': 'GND' } },
          { ref: 'C13', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } }
        ] },
      { y: 250, x0: 680, title: 'SWD', titleDy: 48,
        items: [
          { ref: 'J1', part: 'HX-1.25-4ALB', val: 'SWD 4P', w: 120, stub: 30,
            pins: { '1': '3V3', '2': 'SWDIO', '3': 'SWCLK', '4': 'GND', '5': 'NC', '6': 'NC' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '3V3', x: 1100, y: 760 },
      { type: 'Power', net: '3V3A', x: 1100, y: 700 },
      { type: 'Ground', net: 'GND', x: 1100, y: 640 }
    ]
  },

  // ---------------- P2 ----------------
  {
    name: 'P2',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P2  5V 输入 / ORing / 3.3V 2A BUCK / 传感器 LDO / ToF 负载开关与 PPTC', x: 70, y: 806 },
      { t: '注: 单路 5V 输入（来自 PDB FC_5V），D1/D2 构成 USB 与 PDB 的 5V 二极管 ORing；Q1 方案待冻结。', x: 70, y: 782 },
      { t: '注: U4 TPS22918 为六路 ToF 总开关，EN=PC2 且 100k 下拉，复位期间 ToF 断电；每路再串 100 mA PPTC。', x: 70, y: 760 },
      { t: 'TBD: 10uF/22uF 体电容实际封装需按 BOM 冻结（当前以 0603 符号占位）。', x: 70, y: 738 }
    ],
    blocks: [
      { y: 640, x0: 70, title: '5V 输入 / USB 与 PDB ORing', titleDy: 62,
        items: [
          { ref: 'J2', part: 'HX-1.25-2AWB', val: '5V IN 2P', w: 110, stub: 30, pins: { '1': 'FC_5V', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'D1', part: 'SS54', val: 'SS54 (USB OR)', w: 70, stub: 30, pins: { 'C': '5V_OR', 'A': 'USB_VBUS' } },
          { ref: 'D2', part: 'SS54', val: 'SS54 (PDB OR)', w: 70, stub: 30, pins: { 'C': '5V_OR', 'A': 'FC_5V' } },
          { ref: 'C14', part: 'C0603', val: '10uF', w: 60, stub: 30, pins: { '1': '5V_OR', '2': 'GND' } }
        ] },
      { y: 520, x0: 70, title: 'U2 TPS6282533  5V → 3.3V / 2A', titleDy: 60,
        items: [
          { ref: 'U2', part: 'TPS6282533DMQR', val: 'TPS6282533', w: 160, stub: 32, pins: {
            'VIN': '5V_OR', 'EN': '5V_OR', 'FB': 'FB3V3', 'SW': 'SW3V3', 'GND': 'GND', 'PG': '3V3_PG' } },
          { ref: 'L1', part: '1uH', val: '1uH', w: 80, stub: 30, pins: { '1': 'SW3V3', '2': '3V3' } },
          { ref: 'R3', part: 'R0603', val: '45.3k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'FB3V3' } },
          { ref: 'R4', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'FB3V3', '2': 'GND' } },
          { ref: 'C15', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C16', part: 'C0603', val: '22uF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'TP1', part: 'TP-红色测试点', val: '3V3', w: 55, stub: 25, pins: { '1': '3V3' } }
        ] },
      { y: 400, x0: 70, title: 'U3 TPS7A2033  3V3 → 3V3A 传感器 LDO', titleDy: 60,
        items: [
          { ref: 'U3', part: 'TPS7A2033PDBV', val: 'TPS7A2033', w: 160, stub: 32, pins: {
            'IN': '3V3', 'EN': '3V3', 'OUT': '3V3A', 'GND': 'GND', 'NC': 'NC' } },
          { ref: 'C17', part: 'C0603', val: '1uF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'C18', part: 'C0603', val: '1uF', w: 60, stub: 30, pins: { '1': '3V3A', '2': 'GND' } },
          { ref: 'TP2', part: 'TP-红色测试点', val: '3V3A', w: 55, stub: 25, pins: { '1': '3V3A' } }
        ] },
      { y: 290, x0: 70, title: 'U4 TPS22918  ToF 负载开关（EN=PC2）', titleDy: 60,
        items: [
          { ref: 'U4', part: 'TPS22918DBVR', val: 'TPS22918', w: 170, stub: 32, pins: {
            'VIN': '3V3', 'ON': 'TOF_PWR_EN', 'VOUT': '3V3_TOF', 'CT': 'TOF_CT', 'QOD': 'GND', 'GND': 'GND' } },
          { ref: 'R5', part: 'R0603', val: '100k', w: 60, stub: 30, pins: { '1': 'TOF_PWR_EN', '2': 'GND' } },
          { ref: 'C19', part: 'C0603', val: '1nF', w: 60, stub: 30, pins: { '1': 'TOF_CT', '2': 'GND' } },
          { ref: 'C20', part: 'C0603', val: '10uF', w: 60, stub: 30, pins: { '1': '3V3_TOF', '2': 'GND' } },
          { ref: 'TP3', part: 'TP-红色测试点', val: '3V3_TOF', w: 55, stub: 25, pins: { '1': '3V3_TOF' } }
        ] },
      { y: 180, x0: 70, gap: 14, title: '六路 100 mA PPTC + 100 nF 去耦（3V3_TOF0…5）', titleDy: 56,
        items: [
          { ref: 'F1', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF0' } },
          { ref: 'C21', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF0', '2': 'GND' } },
          { ref: 'F2', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF1' } },
          { ref: 'C22', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF1', '2': 'GND' } },
          { ref: 'F3', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF2' } },
          { ref: 'C23', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF2', '2': 'GND' } },
          { ref: 'F4', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF3' } },
          { ref: 'C24', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF3', '2': 'GND' } },
          { ref: 'F5', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF4' } },
          { ref: 'C25', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF4', '2': 'GND' } },
          { ref: 'F6', part: '0603L010/33V', val: '100mA', w: 70, stub: 25, pins: { '1': '3V3_TOF', '2': '3V3_TOF5' } },
          { ref: 'C26', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF5', '2': 'GND' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '5V_OR', x: 1100, y: 760 },
      { type: 'Power', net: '3V3', x: 1100, y: 700 },
      { type: 'Power', net: '3V3A', x: 1100, y: 640 },
      { type: 'Power', net: '3V3_TOF', x: 1100, y: 580 },
      { type: 'Ground', net: 'GND', x: 1100, y: 520 }
    ]
  },

  // ---------------- P3 ----------------
  {
    name: 'P3',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P3  I2C1 主总线 / TCA9548A 通道分配 / 上拉与 ESD', x: 70, y: 806 },
      { t: '注: TCA9548A 地址 0x70 (A0/A1/A2=GND)，上电默认通道关断；RESET# 由 PC3 控制并 10k 上拉。', x: 70, y: 782 },
      { t: '注: FC 侧主 I2C 上拉 1.5k (R6/R7)；PDB 侧上拉为 DNP，全板只保留这一组有效上拉。', x: 70, y: 760 },
      { t: '注: 通道分配 CH0 前 L5CX / CH1 后 / CH2 左 / CH3 右 / CH4 上 / CH5 下 L1X；CH6、CH7 预留未用。', x: 70, y: 738 }
    ],
    blocks: [
      { y: 560, x0: 70, title: 'U5 TCA9548A I2C mux (0x70)', titleDy: 108,
        items: [
          { ref: 'U5', part: 'TCA9548APWR', val: 'TCA9548APWR', w: 330, stub: 36, pins: {
            'VCC': '3V3', 'GND': 'GND', 'A0': 'GND', 'A1': 'GND', 'A2': 'GND', 'RESET#': 'TCA_RESET',
            'SDA': 'I2C1_SDA', 'SCL': 'I2C1_SCL',
            'SD0': 'I2C_CH0_SDA', 'SC0': 'I2C_CH0_SCL', 'SD1': 'I2C_CH1_SDA', 'SC1': 'I2C_CH1_SCL',
            'SD2': 'I2C_CH2_SDA', 'SC2': 'I2C_CH2_SCL', 'SD3': 'I2C_CH3_SDA', 'SC3': 'I2C_CH3_SCL',
            'SD4': 'I2C_CH4_SDA', 'SC4': 'I2C_CH4_SCL', 'SD5': 'I2C_CH5_SDA', 'SC5': 'I2C_CH5_SCL',
            'SD6': 'NC', 'SC6': 'NC', 'SD7': 'NC', 'SC7': 'NC' } }
        ] },
      { y: 400, x0: 70, title: '主总线上拉 / 复位 / ALERT / PDB_PG / 去耦', titleDy: 58,
        items: [
          { ref: 'R6', part: 'R0603', val: '1.5k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'I2C1_SDA' } },
          { ref: 'R7', part: 'R0603', val: '1.5k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'I2C1_SCL' } },
          { ref: 'R8', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'TCA_RESET' } },
          { ref: 'R9', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'INA226_ALERT' } },
          { ref: 'R10', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3', '2': 'PDB_PG' } },
          { ref: 'C27', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } }
        ] },
      { y: 280, x0: 70, title: '主 I2C ESD 与测试点', titleDy: 56,
        items: [
          { ref: 'D3', part: 'TPD4E05U06DQAR_C125795', val: 'TPD4E05U06', w: 130, stub: 30, pins: {
            'D1+': 'I2C1_SDA', 'D1-': 'GND', 'D2+': 'I2C1_SCL', 'D2-': 'GND', 'GND': 'GND', 'NC': 'NC' } },
          { ref: 'TP10', part: 'TP-红色测试点', val: 'SDA', w: 55, stub: 25, pins: { '1': 'I2C1_SDA' } },
          { ref: 'TP11', part: 'TP-红色测试点', val: 'SCL', w: 55, stub: 25, pins: { '1': 'I2C1_SCL' } },
          { ref: 'TP12', part: 'TP-红色测试点', val: 'TOF_INT_F', w: 65, stub: 25, pins: { '1': 'TOF_INT_F' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '3V3', x: 1100, y: 760 },
      { type: 'Ground', net: 'GND', x: 1100, y: 700 }
    ]
  },

  // ---------------- P4 ----------------
  {
    name: 'P4',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P4  六路 ToF 6-pin 接口 / XSHUT 上拉 / INT 测试点', x: 70, y: 806 },
      { t: '注: 模块料号未冻结，六路统一 6-pin：1=3V3_TOFx 2=GND 3=SDA 4=SCL 5=XSHUT 6=INT (TBD)。', x: 70, y: 782 },
      { t: '注: L5CX (CH0) INT 接 PB4；L1X (CH1–CH5) INT 只到测试点，不接 MCU。XSHUT 上拉到开关后的 3V3_TOFx。', x: 70, y: 760 },
      { t: 'TBD: 若最终模块仅 4-pin，可只接 VIN/GND/SDA/SCL，XSHUT/INT 保留测试点。', x: 70, y: 738 }
    ],
    blocks: [
      { y: 600, x0: 60, gap: 16, title: 'CH0 前 L5CX / CH1 后 L1X / CH2 左 L1X', titleDy: 105,
        items: [
          { ref: 'J4', part: 'HX-1.25-6AWB', val: 'TOF_CH0 L5CX TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF0', '2': 'GND', '3': 'I2C_CH0_SDA', '4': 'I2C_CH0_SCL', '5': 'TOF_XSHUT_F', '6': 'TOF_INT_F', '7': 'NC', '8': 'NC' } },
          { ref: 'R11', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF0', '2': 'TOF_XSHUT_F' } },
          { ref: 'C28', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF0', '2': 'GND' } },
          { ref: 'J5', part: 'HX-1.25-6AWB', val: 'TOF_CH1 L1X TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF1', '2': 'GND', '3': 'I2C_CH1_SDA', '4': 'I2C_CH1_SCL', '5': 'TOF_XSHUT_B', '6': 'TOF_INT_B', '7': 'NC', '8': 'NC' } },
          { ref: 'R12', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF1', '2': 'TOF_XSHUT_B' } },
          { ref: 'C29', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF1', '2': 'GND' } },
          { ref: 'TP5', part: 'TP-红色测试点', val: 'INT_B', w: 55, stub: 25, pins: { '1': 'TOF_INT_B' } },
          { ref: 'J6', part: 'HX-1.25-6AWB', val: 'TOF_CH2 L1X TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF2', '2': 'GND', '3': 'I2C_CH2_SDA', '4': 'I2C_CH2_SCL', '5': 'TOF_XSHUT_L', '6': 'TOF_INT_L', '7': 'NC', '8': 'NC' } },
          { ref: 'R13', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF2', '2': 'TOF_XSHUT_L' } },
          { ref: 'C30', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF2', '2': 'GND' } },
          { ref: 'TP6', part: 'TP-红色测试点', val: 'INT_L', w: 55, stub: 25, pins: { '1': 'TOF_INT_L' } }
        ] },
      { y: 430, x0: 60, gap: 16, title: 'CH3 右 L1X / CH4 上 L1X / CH5 下 L1X', titleDy: 105,
        items: [
          { ref: 'J7', part: 'HX-1.25-6AWB', val: 'TOF_CH3 L1X TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF3', '2': 'GND', '3': 'I2C_CH3_SDA', '4': 'I2C_CH3_SCL', '5': 'TOF_XSHUT_R', '6': 'TOF_INT_R', '7': 'NC', '8': 'NC' } },
          { ref: 'R14', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF3', '2': 'TOF_XSHUT_R' } },
          { ref: 'C31', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF3', '2': 'GND' } },
          { ref: 'TP7', part: 'TP-红色测试点', val: 'INT_R', w: 55, stub: 25, pins: { '1': 'TOF_INT_R' } },
          { ref: 'J8', part: 'HX-1.25-6AWB', val: 'TOF_CH4 L1X TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF4', '2': 'GND', '3': 'I2C_CH4_SDA', '4': 'I2C_CH4_SCL', '5': 'TOF_XSHUT_U', '6': 'TOF_INT_U', '7': 'NC', '8': 'NC' } },
          { ref: 'R15', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF4', '2': 'TOF_XSHUT_U' } },
          { ref: 'C32', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF4', '2': 'GND' } },
          { ref: 'TP8', part: 'TP-红色测试点', val: 'INT_U', w: 55, stub: 25, pins: { '1': 'TOF_INT_U' } },
          { ref: 'J9', part: 'HX-1.25-6AWB', val: 'TOF_CH5 L1X TBD', w: 160, stub: 30, pins: {
            '1': '3V3_TOF5', '2': 'GND', '3': 'I2C_CH5_SDA', '4': 'I2C_CH5_SCL', '5': 'TOF_XSHUT_D', '6': 'TOF_INT_D', '7': 'NC', '8': 'NC' } },
          { ref: 'R16', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': '3V3_TOF5', '2': 'TOF_XSHUT_D' } },
          { ref: 'C33', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3_TOF5', '2': 'GND' } },
          { ref: 'TP9', part: 'TP-红色测试点', val: 'INT_D', w: 55, stub: 25, pins: { '1': 'TOF_INT_D' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '3V3_TOF', x: 1100, y: 760 },
      { type: 'Ground', net: 'GND', x: 1100, y: 700 }
    ]
  },

  // ---------------- P5 ----------------
  {
    name: 'P5',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P5  ICM-42688-P (SPI1) / BMP390 (I2C1 0x76) / W25Q128 (SPI2) / USB-C', x: 70, y: 806 },
      { t: '注: IMU VDDIO=3V3、VDD=3V3A；AP_CS/AP_SCLK/AP_SDI 为 SPI1，AP_SDO 作 MISO。', x: 70, y: 782 },
      { t: '注: BMP390 SDO=GND → 地址 0x76，CSB=3V3 选择 I2C 模式；W25Q128 IO2/IO3 上拉到 3V3 禁用 WP/HOLD。', x: 70, y: 760 },
      { t: '注: USB-C CC1/CC2 各 5.1k 下拉；VBUS 经 10k/10k 分压到 PC1，USB D+/D- 经 USBLC6-2SC6 ESD。', x: 70, y: 738 }
    ],
    blocks: [
      { y: 615, x0: 70, title: 'U6 ICM-42688-P (SPI1)', titleDy: 88,
        items: [
          { ref: 'U6', part: 'ICM-42688-P', val: 'ICM-42688-P', w: 420, stub: 36, pins: {
            'AP_SDO/AP_AD0': 'SPI1_MISO', 'RESV': 'NC', 'INT1/INT': 'IMU_INT1', 'VDDIO': '3V3',
            'GND': 'GND', 'VDD': '3V3A', 'INT2/FSYNC/CLKIN': 'NC', 'AP_CS': 'SPI1_NSS',
            'AP_SCL/AP_SCLK': 'SPI1_SCK', 'AP_SDA/AP_SDIO/AP_SDI': 'SPI1_MOSI' } },
          { ref: 'C34', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3A', '2': 'GND' } },
          { ref: 'C35', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': '3V3', '2': 'GND' } }
        ] },
      { y: 450, x0: 70, title: 'U7 BMP390 (I2C1 0x76) 与 U8 W25Q128JVSIQ (SPI2)', titleDy: 78,
        items: [
          { ref: 'U7', part: 'BMP390', val: 'BMP390', w: 170, stub: 32, pins: {
            'VDDIO': '3V3', 'VDD': '3V3A', 'VSS': 'GND', 'SCK': 'I2C1_SCL', 'SDI': 'I2C1_SDA',
            'SDO': 'GND', 'CSB': '3V3', 'INT': 'NC' } },
          { ref: 'C36', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3A', '2': 'GND' } },
          { ref: 'C37', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3', '2': 'GND' } },
          { ref: 'U8', part: 'W25Q128JVSIQ', val: 'W25Q128JVSIQ', w: 240, stub: 32, pins: {
            'CS#': 'FLASH_CS', 'DO': 'SPI2_MISO', 'IO2': '3V3', 'GND': 'GND',
            'DI': 'SPI2_MOSI', 'CLK': 'SPI2_SCK', 'IO3': '3V3', 'VCC': '3V3' } },
          { ref: 'C38', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '3V3', '2': 'GND' } }
        ] },
      { y: 280, x0: 70, title: 'J10 USB-C / U9 USBLC6-2SC6 / VBUS 分压', titleDy: 80,
        items: [
          { ref: 'J10', part: 'TypeC-16PIN', val: 'USB-C 16P', w: 200, stub: 32, pins: {
            'GND': 'GND', 'VBUS': 'USB_VBUS', 'SBU2': 'NC', 'CC1': 'USB_CC1', 'DN2': 'USB_DM',
            'DP1': 'USB_DP', 'DN1': 'USB_DM', 'DP2': 'USB_DP', 'SBU1': 'NC', 'CC2': 'USB_CC2', 'SHELL': 'GND' } },
          { ref: 'U9', part: 'USBLC6-2SC6', val: 'USBLC6-2SC6', w: 180, stub: 30, pins: {
            'I/O1': 'USB_DM', 'GND': 'GND', 'I/O2': 'USB_DP', 'VBUS': 'USB_VBUS' } },
          { ref: 'R17', part: 'R0603', val: '5.1k', w: 60, stub: 30, pins: { '1': 'USB_CC1', '2': 'GND' } },
          { ref: 'R18', part: 'R0603', val: '5.1k', w: 60, stub: 30, pins: { '1': 'USB_CC2', '2': 'GND' } },
          { ref: 'R19', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'USB_VBUS', '2': 'USB_VBUS_SENSE' } },
          { ref: 'R20', part: 'R0603', val: '10k', w: 60, stub: 30, pins: { '1': 'USB_VBUS_SENSE', '2': 'GND' } },
          { ref: 'C39', part: 'C0603', val: '100nF', w: 60, stub: 30, pins: { '1': 'USB_VBUS_SENSE', '2': 'GND' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '3V3', x: 1100, y: 700 },
      { type: 'Power', net: '3V3A', x: 1100, y: 640 },
      { type: 'Ground', net: 'GND', x: 1100, y: 580 }
    ]
  },

  // ---------------- P6 ----------------
  {
    name: 'P6',
    texts: [
      { t: 'STM32F405RGT6 飞控板 P6  USART1 DEBUG / USART2 ELRS / UART5 伴飞 / PDB 8-pin / TIM8 电机 / 蜂鸣器 / WS2812', x: 70, y: 806 },
      { t: '注: 伴飞 8-pin = GND,GND,TX,RX,SYNC,RESET,EN,spare；EN 与 RESET 默认断电/复位，伴飞电源由 PDB 独立 2-pin 供给。', x: 70, y: 782 },
      { t: '注: PDB 8-pin 与 PDB 侧 J2 一一对应；电机信号每路串 33 Ω 并留测试点，ESC 端另由 PDB 扇出。', x: 70, y: 760 },
      { t: '注: PA8→WS2812 需 330 Ω 串阻；蜂鸣器由 PC13 经 2N7002 低边驱动。', x: 70, y: 738 }
    ],
    blocks: [
      { y: 620, x0: 70, title: 'J11 DEBUG / J12 ELRS / J13 伴飞 / J14 PDB 8-pin', titleDy: 92,
        items: [
          { ref: 'J11', part: 'HX-1.25-4ALB', val: 'DEBUG USART1', w: 140, stub: 30, pins: {
            '1': '3V3', '2': 'USART1_TX', '3': 'USART1_RX', '4': 'GND', '5': 'NC', '6': 'NC' } },
          { ref: 'J12', part: 'HX-1.25-4ALB', val: 'ELRS USART2', w: 140, stub: 30, pins: {
            '1': '5V_OR', '2': 'USART2_RX', '3': 'USART2_TX', '4': 'GND', '5': 'NC', '6': 'NC' } },
          { ref: 'J13', part: 'HX-1.25-8AWB', val: 'COMPANION 8P', w: 190, stub: 30, pins: {
            '1': 'GND', '2': 'GND', '3': 'UART5_TX', '4': 'UART5_RX', '5': 'TIME_SYNC',
            '6': 'COMP_RESET', '7': 'COMP_EN', '8': 'NC', '9': 'NC', '10': 'NC' } },
          { ref: 'J14', part: 'HX-1.25-8AWB', val: 'PDB 8P', w: 190, stub: 30, pins: {
            '1': 'GND', '2': 'GND', '3': 'I2C1_SDA', '4': 'I2C1_SCL', '5': 'INA226_ALERT',
            '6': 'VBAT_SENSE', '7': 'PDB_PG', '8': 'COMP_EN', '9': 'NC', '10': 'NC' } }
        ] },
      { y: 470, x0: 70, title: 'TIM8 电机信号 M1/M2（33 Ω 源端串阻 + 测试点 + 2-pin 输出）', titleDy: 62,
        items: [
          { ref: 'R21', part: 'R0603', val: '33R', w: 60, stub: 28, pins: { '1': 'ESC_PWM1_MCU', '2': 'ESC_PWM1' } },
          { ref: 'J15', part: 'HX-1.25-2AWB', val: 'PWM1 OUT', w: 110, stub: 28, pins: { '1': 'ESC_PWM1', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'TP13', part: 'TP-红色测试点', val: 'M1', w: 55, stub: 25, pins: { '1': 'ESC_PWM1' } },
          { ref: 'R22', part: 'R0603', val: '33R', w: 60, stub: 28, pins: { '1': 'ESC_PWM2_MCU', '2': 'ESC_PWM2' } },
          { ref: 'J16', part: 'HX-1.25-2AWB', val: 'PWM2 OUT', w: 110, stub: 28, pins: { '1': 'ESC_PWM2', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'TP14', part: 'TP-红色测试点', val: 'M2', w: 55, stub: 25, pins: { '1': 'ESC_PWM2' } }
        ] },
      { y: 360, x0: 70, title: 'TIM8 电机信号 M3/M4', titleDy: 55,
        items: [
          { ref: 'R23', part: 'R0603', val: '33R', w: 60, stub: 28, pins: { '1': 'ESC_PWM3_MCU', '2': 'ESC_PWM3' } },
          { ref: 'J17', part: 'HX-1.25-2AWB', val: 'PWM3 OUT', w: 110, stub: 28, pins: { '1': 'ESC_PWM3', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'TP15', part: 'TP-红色测试点', val: 'M3', w: 55, stub: 25, pins: { '1': 'ESC_PWM3' } },
          { ref: 'R24', part: 'R0603', val: '33R', w: 60, stub: 28, pins: { '1': 'ESC_PWM4_MCU', '2': 'ESC_PWM4' } },
          { ref: 'J18', part: 'HX-1.25-2AWB', val: 'PWM4 OUT', w: 110, stub: 28, pins: { '1': 'ESC_PWM4', '2': 'GND', '3': 'NC', '4': 'NC' } },
          { ref: 'TP16', part: 'TP-红色测试点', val: 'M4', w: 55, stub: 25, pins: { '1': 'ESC_PWM4' } }
        ] },
      { y: 255, x0: 70, title: '蜂鸣器（PC13 → 2N7002 低边）', titleDy: 55,
        items: [
          { ref: 'BZ1', part: 'buzzer', val: '5V BUZZER', w: 90, stub: 28, pins: { '+': '5V_OR', '-': 'BUZZ_N' } },
          { ref: 'Q1', part: '2N7002', val: '2N7002', w: 80, stub: 28, pins: { 'G': 'BUZZ_G', 'D': 'BUZZ_N', 'S': 'GND' } },
          { ref: 'R25', part: 'R0603', val: '100R', w: 60, stub: 28, pins: { '1': 'BUZZER_CTL', '2': 'BUZZ_G' } },
          { ref: 'R26', part: 'R0603', val: '100k', w: 60, stub: 28, pins: { '1': 'BUZZ_G', '2': 'GND' } }
        ] },
      { y: 165, x0: 70, title: 'WS2812B 状态灯（PA8 → 330 Ω）', titleDy: 52,
        items: [
          { ref: 'R27', part: 'R0603', val: '330R', w: 60, stub: 28, pins: { '1': 'WS2812_DIN_MCU', '2': 'WS2812_DIN' } },
          { ref: 'LED1', part: 'WS2812B', val: 'WS2812B', w: 110, stub: 28, pins: { 'VDD': '5V_OR', 'DIN': 'WS2812_DIN', 'DOUT': 'NC', 'GND': 'GND' } },
          { ref: 'C40', part: 'C0603', val: '100nF', w: 60, stub: 25, pins: { '1': '5V_OR', '2': 'GND' } }
        ] }
    ],
    flags: [
      { type: 'Power', net: '5V_OR', x: 1100, y: 760 },
      { type: 'Power', net: '3V3', x: 1100, y: 700 },
      { type: 'Ground', net: 'GND', x: 1100, y: 640 }
    ]
  }
];

// ===== DSH schematic builder engine (JLC EDA Pro CLI / Source API) =====
const LIB = '0819f05c4eef4c71ace90d822a990e87';
const LOG = { placed: 0, wires: 0, nc: 0, texts: 0, flags: 0, errors: [], unmatchedKeys: [], ncPins: [], comps: [] };
const CTX = (p) => ({ projectId: TARGET.project, schematicName: TARGET.schematic, pageName: p });

function cands(name) {
  const s = String(name == null ? '' : name);
  const out = [s];
  const i = s.indexOf('(');
  if (i > 0) out.push(s.slice(0, i));
  const m = s.match(/\(([^)]+)\)/);
  if (m) out.push(m[1]);
  const dash = s.split('-')[0];
  if (dash) out.push(dash);
  return out.map(x => x.trim().toUpperCase()).filter(Boolean);
}

async function setNC(ctx, pid, pinId) {
  try {
    const r = await eda.sch_SourcePin.setNoConnect({ ...ctx, primitiveId: pid, pinId, noConnect: true });
    if (r && r.ok) LOG.nc++; else LOG.errors.push('NC ' + pinId + ' ' + JSON.stringify(r));
  } catch (e) { LOG.errors.push('NC ' + pinId + ' ' + e.message); }
}

async function placeItem(pageName, item, cx, cy) {
  const ctx = CTX(pageName);
  const props = {};
  if (item.val != null) props.Value = String(item.val);
  if (item.note != null) props['Description'] = String(item.note);
  const addOpts = { ...ctx, libraryUuid: LIB, name: item.part, x: cx, y: cy, designator: item.ref };
  if (Object.keys(props).length) addOpts.properties = props;
  if (item.rot) addOpts.rotation = item.rot;
  if (item.mirror) addOpts.mirror = true;
  const r = await eda.sch_SourcePrimitiveComponent.add(addOpts);
  if (!r || !r.ok) { LOG.errors.push(item.ref + ':ADD:' + JSON.stringify(r)); return; }
  const pid = r.value.primitiveId;
  const geo = await eda.sch_SourcePin.getGeometry({ ...ctx, primitiveId: pid });
  if (!geo || !geo.ok) { LOG.errors.push(item.ref + ':GEO:' + JSON.stringify(geo)); return; }
  LOG.placed++;
  LOG.comps.push({ page: pageName, ref: item.ref, part: item.part, val: item.val || '', x: cx, y: cy });

  const assign = item.pins || {};
  const A = {};
  for (const k of Object.keys(assign)) A[k.toUpperCase()] = assign[k];
  const used = new Set();
  const L = item.stub == null ? 30 : item.stub;

  // stagger stub lengths per side so net-name labels of adjacent pins do not overlap
  const lenOf = {};
  const bySide = {};
  for (const p of geo.value) { const s = p.side || 'unknown'; (bySide[s] = bySide[s] || []).push(p); }
  for (const s of Object.keys(bySide)) {
    const horiz = (s === 'left' || s === 'right');
    bySide[s].sort((a, b) => horiz ? a.y - b.y : a.x - b.x);
    bySide[s].forEach((p, i) => { lenOf[p.pinId] = L + (i % 3) * 50; });
  }

  for (const p of geo.value) {
    let net;
    const cs = cands(p.pinName);
    for (const c of cs) { if (Object.prototype.hasOwnProperty.call(A, c)) { net = A[c]; used.add(c); break; } }
    if (net === undefined) {
      LOG.unmatchedKeys.push(item.ref + ' #' + p.pinNumber + ' ' + p.pinName + ' (unassigned -> NC)');
      await setNC(ctx, pid, p.pinId);
      continue;
    }
    if (net === null || net === 'NC') { LOG.ncPins.push(item.ref + '#' + p.pinNumber); await setNC(ctx, pid, p.pinId); continue; }

    const b = p.bodyBBox;
    const Lp = lenOf[p.pinId] == null ? L : lenOf[p.pinId];
    let dx = 0, dy = 0;
    if (p.side === 'left') dx = -Lp;
    else if (p.side === 'right') dx = Lp;
    else if (p.side === 'top') dy = Lp;
    else if (p.side === 'bottom') dy = -Lp;
    else if (p.x > b.maxX + 0.4) dx = Lp;
    else if (p.x < b.minX - 0.4) dx = -Lp;
    else if (p.y > b.maxY + 0.4) dy = Lp;
    else dy = -Lp;

    try {
      const w = await eda.sch_SourcePrimitiveWire.add({ ...ctx, line: [[p.x, p.y], [p.x + dx, p.y + dy]], net: String(net) });
      if (w && w.ok) LOG.wires++; else LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + JSON.stringify(w));
    } catch (e) { LOG.errors.push(item.ref + '#' + p.pinNumber + ':WIRE:' + e.message); }
  }
  for (const k of Object.keys(assign)) if (!used.has(k.toUpperCase())) LOG.unmatchedKeys.push(item.ref + ' ASSIGN-KEY-NOT-FOUND: ' + k);
}

async function buildPage(page) {
  const ctx = CTX(page.name);
  for (const t of (page.texts || [])) {
    const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: t.t, x: t.x, y: t.y });
    if (r && r.ok) LOG.texts++; else LOG.errors.push('TEXT:' + JSON.stringify(r));
  }
  for (const blk of (page.blocks || [])) {
    let x = blk.x0 == null ? 70 : blk.x0;
    const y = blk.y;
    if (blk.title) {
      const r = await eda.sch_SourcePrimitiveText.add({ ...ctx, text: blk.title, x: x, y: y + (blk.titleDy == null ? 58 : blk.titleDy) });
      if (r && r.ok) LOG.texts++; else LOG.errors.push('TITLE:' + JSON.stringify(r));
    }
    for (const item of (blk.items || [])) {
      const w = item.w == null ? 80 : item.w;
      const cx = item.x == null ? x + w / 2 : item.x;
      const cy = item.y == null ? y : item.y;
      await placeItem(page.name, item, cx, cy);
      x += w + (item.gap == null ? blk.gap == null ? 40 : blk.gap : item.gap);
    }
  }
  for (const f of (page.flags || [])) {
    try {
      const r = await eda.sch_SourcePrimitiveComponent.addNetFlag({ ...ctx, type: f.type, net: f.net, x: f.x, y: f.y, rotation: f.rot == null ? 0 : f.rot });
      if (r && r.ok) LOG.flags++; else LOG.errors.push('FLAG:' + JSON.stringify(r));
    } catch (e) { LOG.errors.push('FLAG:' + e.message); }
  }
}

for (const page of PAGES) { await buildPage(page); }
try { await eda.sch_SourceDocument.waitForPersistReady({ projectId: TARGET.project }); } catch (e) { LOG.errors.push('PERSIST:' + e.message); }
LOG.ok = LOG.errors.length === 0 && LOG.unmatchedKeys.length === 0;
return LOG;
