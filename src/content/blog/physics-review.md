---
title: 基础物理学-期末复习总结
publishDate: '2026-12-29 16:18:58'
description: 基础物理学 B 期末核心知识点与公式全景速查，覆盖气体动理论、热力学基础、波动光学与量子力学。
tags:
- 基础物理学B
- 期末复习
language: 中文
draft: false
comment: false
updatedDate: '2026-12-29 16:20:07'
heroImage:
  src: './assets/cover-physics-review.webp'
  alt: '水晶三棱镜折射光谱与量子波纹物理封面'
  color: '#4E79A7'
---

## 第五章 气体动理论

### 1. 理想气体状态方程与微观统计公式

- **物态方程**：$pV = \nu RT = \dfrac{m}{M}RT$，$p = nkT$（$n = \dfrac{N}{V}$ 为分子数密度，$R = N_A k$）
- **压强公式**：$p = \dfrac{1}{3}nm\overline{v^2} = \dfrac{2}{3}n\bar{\varepsilon}_k$（$\bar{\varepsilon}_k = \dfrac{1}{2}m\overline{v^2}$ 为分子平均平动动能）
- **温度的统计意义**：$\bar{\varepsilon}_k = \dfrac{3}{2}kT$（温度是分子平均平动动能的量度）

### 2. 能量均分定理与理想气体内能

- **能量均分定理**：温度为 $T$ 的平衡态下，分子每个自由度的平均动能均为 $\dfrac{1}{2}kT$，分子平均总动能 $\bar{\varepsilon} = \dfrac{i}{2}kT$。
- **常见自由度 $i$**（常温不计振动）：单原子 $i=3$；刚性双原子 $i=5$；刚性非线性多原子 $i=6$。
- **理想气体内能**：$E = \nu\dfrac{i}{2}RT = \dfrac{m}{M}\dfrac{i}{2}RT$（仅为温度 $T$ 的单值函数）。

### 3. 麦克斯韦速率分布律

- **速率分布函数**：$f(v) = \dfrac{\mathrm{d}N}{N\,\mathrm{d}v} = 4\pi\left(\dfrac{m}{2\pi kT}\right)^{\frac{3}{2}} e^{-\frac{mv^2}{2kT}} v^2$
- **积分规则**：
  - 归一化：$\displaystyle\int_0^\infty f(v)\,\mathrm{d}v = 1$
  - 区间分子数占比：$\dfrac{\Delta N}{N} = \displaystyle\int_{v_1}^{v_2} f(v)\,\mathrm{d}v$
  - 任意物理量平均值：$\bar{g} = \displaystyle\int_0^\infty g(v)f(v)\,\mathrm{d}v$
- **三种特征速率**（大小关系 $v_p < \bar{v} < v_{\mathrm{rms}}$，比值约 $1 : 1.13 : 1.22$）：
  - 最概然速率：$v_p = \sqrt{\dfrac{2kT}{m}} = \sqrt{\dfrac{2RT}{M}}$
  - 平均速率：$\bar{v} = \sqrt{\dfrac{8kT}{\pi m}} = \sqrt{\dfrac{8RT}{\pi M}}$
  - 方均根速率：$v_{\mathrm{rms}} = \sqrt{\overline{v^2}} = \sqrt{\dfrac{3kT}{m}} = \sqrt{\dfrac{3RT}{M}}$

### 4. 玻耳兹曼能量分布律

- **外力场分子数密度分布**：$n = n_0 e^{-\frac{E_p}{kT}}$
- **重力场按高度分布**：$n = n_0 e^{-\frac{mgz}{kT}}$
- **等温气压公式**：$p = p_0 e^{-\frac{Mgz}{RT}}$

### 5. 分子平均碰撞频率与平均自由程

- **平均碰撞频率**：$\bar{Z} = \sqrt{2}\pi d^2 \bar{v} n$（$d$ 为分子有效直径）
- **平均自由程**：$\bar{\lambda} = \dfrac{\bar{v}}{\bar{Z}} = \dfrac{1}{\sqrt{2}\pi d^2 n} = \dfrac{kT}{\sqrt{2}\pi d^2 p}$
  - 做题常考：$T$ 不变时 $\bar{\lambda} \propto \dfrac{1}{p}$，$\bar{Z} \propto p$；$V$ 不变（$n$ 不变）时 $\bar{\lambda}$ 不变，$\bar{Z} \propto \sqrt{T}$。

### 6. 范德瓦尔斯方程（真实气体）

- **1 mol**：$\left(p + \dfrac{a}{V_m^2}\right)(V_m - b) = RT$
- **$\nu$ mol（质量 $m$）**：$\left(p + \nu^2\dfrac{a}{V^2}\right)(V - \nu b) = \nu RT$
  - $a$：分子间引力修正（内压强）；$b$：分子本身体积修正（排斥体积）。

---

## 第六章 热力学基础

### 1. 热力学第一定律与基本量

- **热力学第零定律**：两系统分别与第三系统处于热平衡，则它们彼此必处于热平衡（定义温度）。
- **准静态过程功**：$A = \displaystyle\int_{V_1}^{V_2} p\,\mathrm{d}V$（膨胀 $A>0$，压缩 $A<0$；$p\text{-}V$ 图曲线下面积）。
- **理想气体内能增量**：$\Delta E = \nu\dfrac{i}{2}R(T_2 - T_1) = \nu C_{V,\mathrm{m}}(T_2 - T_1)$（只与初末温度有关）。
- **热力学第一定律**：$Q = \Delta E + A$，微分式 $\text{đ}Q = \mathrm{d}E + \text{đ}A$（吸热 $Q>0$，对外作功 $A>0$）。
- **摩尔热容**：$C_m = \dfrac{1}{\nu}\dfrac{\text{đ}Q}{\mathrm{d}T}$，热量 $Q = \nu\displaystyle\int_{T_1}^{T_2} C_m\,\mathrm{d}T$。
  - $C_{V,\mathrm{m}} = \dfrac{i}{2}R$，$C_{p,\mathrm{m}} = \dfrac{i+2}{2}R$
  - **迈耶公式**：$C_{p,\mathrm{m}} - C_{V,\mathrm{m}} = R$
  - **比热容比（绝热指数）**：$\gamma = \dfrac{C_{p,\mathrm{m}}}{C_{V,\mathrm{m}}} = \dfrac{i+2}{i}$（单原子 $\frac{5}{3}$，双原子 $\frac{7}{5}$，多原子 $\frac{4}{3}$）

### 2. 理想气体典型准静态过程对照表

| 过程     | 过程方程                                                             | 内能增量 $\Delta E$               | 对外作功 $A$                                            | 吸收热量 $Q$                                                                              |
|:-------- |:-------------------------------------------------------------------- |:--------------------------------- |:------------------------------------------------------- |:----------------------------------------------------------------------------------------- |
| **等体** | $\dfrac{p}{T} = C$                                                   | $\nu C_{V,\mathrm{m}}(T_2 - T_1)$ | $0$                                                     | $Q_V = \Delta E = \nu C_{V,\mathrm{m}}(T_2 - T_1)$                                        |
| **等压** | $\dfrac{V}{T} = C$                                                   | $\nu C_{V,\mathrm{m}}(T_2 - T_1)$ | $p(V_2 - V_1) = \nu R(T_2 - T_1)$                       | $Q_p = \nu C_{p,\mathrm{m}}(T_2 - T_1)$                                                   |
| **等温** | $pV = C$                                                             | $0$                               | $\nu RT\ln\dfrac{V_2}{V_1} = \nu RT\ln\dfrac{p_1}{p_2}$ | $Q_T = A = \nu RT\ln\dfrac{V_2}{V_1}$                                                     |
| **绝热** | $pV^\gamma = C$<br>$TV^{\gamma-1} = C$<br>$p^{1-\gamma}T^\gamma = C$ | $\nu C_{V,\mathrm{m}}(T_2 - T_1)$ | $-\Delta E = \dfrac{p_1V_1 - p_2V_2}{\gamma - 1}$       | $0$                                                                                       |
| **多方** | $pV^n = C$                                                           | $\nu C_{V,\mathrm{m}}(T_2 - T_1)$ | $\dfrac{p_1V_1 - p_2V_2}{n - 1}$                        | $\nu C_{n,\mathrm{m}}(T_2 - T_1)$，$C_{n,\mathrm{m}} = C_{V,\mathrm{m}} + \dfrac{R}{1-n}$ |

- **曲线斜率比较**：同一点处绝热线比等温线更陡，$\left(\dfrac{\mathrm{d}p}{\mathrm{d}V}\right)_{\text{绝热}} = \gamma\left(\dfrac{\mathrm{d}p}{\mathrm{d}V}\right)_{\text{等温}}$。

### 3. 循环过程与卡诺循环

- **循环净功**：$A_{\text{净}} = Q_{\text{吸}} - |Q_{\text{放}}|$（$p\text{-}V$ 图闭合曲线面积：顺时针正循环 $A>0$，逆时针逆循环 $A<0$）。
- **热机效率**：$\eta = \dfrac{A}{Q_1} = 1 - \dfrac{|Q_2|}{Q_1}$；**卡诺热机效率**：$\eta_C = 1 - \dfrac{T_2}{T_1}$
- **致冷系数**：$\omega = \dfrac{Q_2}{|A|} = \dfrac{Q_2}{|Q_1| - Q_2}$；**卡诺致冷系数**：$\omega_C = \dfrac{T_2}{T_1 - T_2}$

### 4. 热力学第二定律与卡诺定理

- **开尔文表述**：不可能从单一热源吸取热量，使之完全变为有用功而不产生其他影响（第二类永动机不可能制成）。
- **克劳修斯表述**：不可能使热量自动地从低温物体传向高温物体而不产生其他影响。
- **卡诺定理**：工作在相同两个恒温热源之间的一切热机，可逆热机效率最高，且所有可逆热机效率相等、与工作物质无关（$\eta \le 1 - \dfrac{T_2}{T_1}$）。
- **统计意义**：孤立系统内部自发过程总是从包含微观状态数少（概率小、较有序）的宏观态向微观状态数多（概率大、更无序）的宏观态进行。

### 5. 熵与熵增加原理

- **玻耳兹曼熵**：$S = k\ln\Omega$（$\Omega$ 为热力学概率/微观状态数）
- **克劳修斯熵**：$\Delta S = S_2 - S_1 = \displaystyle\int_1^2 \left(\dfrac{\text{đ}Q}{T}\right)_{\text{可逆}}$（熵是状态函数，算不可逆过程熵变时须在初末态间设计可逆过程积分！）
- **理想气体熵变三公式**（背熟，直接代入初末态参量）：
  $$\Delta S = \nu C_{V,\mathrm{m}}\ln\dfrac{T_2}{T_1} + \nu R\ln\dfrac{V_2}{V_1} = \nu C_{p,\mathrm{m}}\ln\dfrac{T_2}{T_1} - \nu R\ln\dfrac{p_2}{p_1} = \nu C_{V,\mathrm{m}}\ln\dfrac{p_2}{p_1} + \nu C_{p,\mathrm{m}}\ln\dfrac{V_2}{V_1}$$
- **恒温热源吸/放热熵变**：$\Delta S = \dfrac{Q}{T}$；**恒定热容物体（水/固体）**：$\Delta S = mc\ln\dfrac{T_2}{T_1}$。
- **克劳修斯不等式与熵增加原理**：$\mathrm{d}S \ge \dfrac{\text{đ}Q}{T}$；**孤立系统** $\Delta S \ge 0$（可逆取“$=$”，不可逆取“$>$”）。
- **热力学第三定律**：不可能用有限的步骤使物体冷却到绝对零度（绝对零度不可达到）。

---

## 第十章 机械振动

### 1. 简谐振动（SHM）

- **运动方程**：$x(t) = A\cos(\omega t + \varphi)$
- **速度与加速度**：$v = -\omega A\sin(\omega t + \varphi)$，$a = -\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$
- **微分方程**：$\dfrac{\mathrm{d}^2 x}{\mathrm{d}t^2} + \omega^2 x = 0$（角谐振动：$\dfrac{\mathrm{d}^2\theta}{\mathrm{d}t^2} + \omega^2\theta = 0$）
- **常见系统固有角频率与周期**：
  - 弹簧振子：$\omega = \sqrt{\dfrac{k}{m}}$，$T = 2\pi\sqrt{\dfrac{m}{k}}$
  - 单摆（小角）：$\omega = \sqrt{\dfrac{g}{l}}$，$T = 2\pi\sqrt{\dfrac{l}{g}}$
  - 复摆（物理摆）：$\omega = \sqrt{\dfrac{mgd}{J}}$，$T = 2\pi\sqrt{\dfrac{J}{mgd}}$（$d$ 为转轴到质心距离，$J$ 为对转轴转动惯量）
  - 扭摆：$\omega = \sqrt{\dfrac{\kappa}{J}}$，$T = 2\pi\sqrt{\dfrac{J}{\kappa}}$
- **由初条件 $(x_0, v_0)$ 求 $A, \varphi$**：
  $$A = \sqrt{x_0^2 + \dfrac{v_0^2}{\omega^2}},\qquad \tan\varphi = -\dfrac{v_0}{\omega x_0}$$
  - **象限判定（旋转矢量法）**：$x_0 = A\cos\varphi$ 定左右，$v_0 = -\omega A\sin\varphi$ 定上下（$v_0 > 0$ 在三、四象限，$v_0 < 0$ 在一、二象限）。
- **能量**：$E_k = \dfrac{1}{2}m\omega^2 A^2\sin^2(\omega t + \varphi)$，$E_p = \dfrac{1}{2}kA^2\cos^2(\omega t + \varphi)$；
  - 总机械能守恒：$E = E_k + E_p = \dfrac{1}{2}kA^2 = \dfrac{1}{2}m\omega^2 A^2$；
  - 一个周期内平均动能与势能：$\bar{E}_k = \bar{E}_p = \dfrac{1}{2}E = \dfrac{1}{4}kA^2$。

### 2. 阻尼振动与受迫振动

- **阻尼振动微分方程**：$\dfrac{\mathrm{d}^2 x}{\mathrm{d}t^2} + 2\beta\dfrac{\mathrm{d}x}{\mathrm{d}t} + \omega_0^2 x = 0$（阻尼系数 $\beta = \dfrac{\gamma}{2m}$）
  - 弱阻尼（$\beta < \omega_0$）：$x = A_0 e^{-\beta t}\cos(\omega t + \varphi)$，$\omega = \sqrt{\omega_0^2 - \beta^2}$，$T = \dfrac{2\pi}{\sqrt{\omega_0^2 - \beta^2}} > T_0$
  - 临界阻尼（$\beta = \omega_0$）：最快无振荡回到平衡位置；过阻尼（$\beta > \omega_0$）：缓慢趋于平衡位置。
- **受迫振动微分方程**：$\dfrac{\mathrm{d}^2 x}{\mathrm{d}t^2} + 2\beta\dfrac{\mathrm{d}x}{\mathrm{d}t} + \omega_0^2 x = f_0\cos\omega_d t$（$f_0 = \dfrac{F_0}{m}$）
  - 稳态解：$x = A\cos(\omega_d t + \varphi)$，其中
    $$A = \dfrac{f_0}{\sqrt{(\omega_0^2 - \omega_d^2)^2 + 4\beta^2\omega_d^2}},\qquad \tan\varphi = \dfrac{-2\beta\omega_d}{\omega_0^2 - \omega_d^2}$$
  - **位移共振角频率**：$\omega_r = \sqrt{\omega_0^2 - 2\beta^2}$（须满足 $\omega_0^2 > 2\beta^2$）
  - **速度共振角频率**：$\omega_d = \omega_0$（此时驱动力与速度同相，吸收功率最大）

### 3. 简谐振动的合成

- **同方向同频率**：$x_1 = A_1\cos(\omega t+\varphi_1)$，$x_2 = A_2\cos(\omega t+\varphi_2)$，合振动 $x = A\cos(\omega t+\varphi)$：
  $$A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos(\varphi_2 - \varphi_1)},\qquad \tan\varphi = \dfrac{A_1\sin\varphi_1 + A_2\sin\varphi_2}{A_1\cos\varphi_1 + A_2\cos\varphi_2}$$
  - 加强：$\Delta\varphi = \pm 2k\pi \Rightarrow A = A_1 + A_2$；减弱：$\Delta\varphi = \pm(2k+1)\pi \Rightarrow A = |A_1 - A_2|$。
- **同方向不同频率（拍）**：两等幅相近频率振动合成
  $$x = 2A\cos\left(\dfrac{\omega_2 - \omega_1}{2}t\right)\cos\left(\dfrac{\omega_2 + \omega_1}{2}t\right),\qquad \text{拍频 }\nu_{\text{拍}} = |\nu_2 - \nu_1|$$
- **相互垂直同频率**（$\Delta\varphi = \varphi_y - \varphi_x$）：
  - 轨迹方程：$\dfrac{x^2}{A_x^2} + \dfrac{y^2}{A_y^2} - \dfrac{2xy}{A_xA_y}\cos\Delta\varphi = \sin^2\Delta\varphi$
  - $\Delta\varphi = 0$ 一三象限直线；$\Delta\varphi = \pi$ 二四象限直线；$\Delta\varphi = +\dfrac{\pi}{2}$ 顺时针正椭圆；$\Delta\varphi = -\dfrac{\pi}{2}$ 逆时针正椭圆。
- **相互垂直不同频率（李萨如图形）**：$\dfrac{\nu_x}{\nu_y} = \dfrac{N_{\text{竖}}}{N_{\text{横}}}$（$N_{\text{竖}}$ 为与竖直切线 $x=A_x$ 的切点数，$N_{\text{横}}$ 为与水平切线 $y=A_y$ 的切点数）。

---

## 第十一章 机械波和电磁波

### 1. 机械波基本参量与波速

- **基本关系**：$u = \nu\lambda = \dfrac{\lambda}{T}$，角波数 $k = \dfrac{2\pi}{\lambda}$，$\omega = 2\pi\nu = ku$（频率 $\nu$ 由波源决定，波速 $u$ 由介质决定）。
- **常见波速公式**：
  - 弦上横波：$u = \sqrt{\dfrac{T}{\eta}}$（$T$ 张力，$\eta$ 线密度）
  - 固体细棒纵波：$u = \sqrt{\dfrac{Y}{\rho}}$（$Y$ 杨氏模量）；固体横波：$u_t = \sqrt{\dfrac{N}{\rho}}$（$N$ 切变模量）
  - 液体/气体纵波：$u = \sqrt{\dfrac{B}{\rho}}$（$B$ 体弹性模量）；理想气体声速：$u = \sqrt{\dfrac{\gamma RT}{M}}$

### 2. 平面简谐波的波函数与波动方程

- **波函数**（沿 $+x$ 传播取“$-$”，沿 $-x$ 传播取“$+$”）：
  $$y(x,t) = A\cos\left[\omega\left(t \mp \dfrac{x}{u}\right) + \varphi_0\right] = A\cos(\omega t \mp kx + \varphi_0) = A\cos\left[2\pi\left(\dfrac{t}{T} \mp \dfrac{x}{\lambda}\right) + \varphi_0\right]$$
  - 若已知 $x = x_0$ 处振动方程 $y(x_0,t) = A\cos(\omega t + \varphi_0)$，则波函数为 $y(x,t) = A\cos\left[\omega\left(t \mp \dfrac{x - x_0}{u}\right) + \varphi_0\right]$。
  - **同波线上两点相位差**：$\Delta\varphi = \varphi_2 - \varphi_1 = -\dfrac{2\pi}{\lambda}(x_2 - x_1)$（下游比上游相位落后）。
- **一维波动方程**：$\dfrac{\partial^2 y}{\partial t^2} = u^2\dfrac{\partial^2 y}{\partial x^2}$

### 3. 波的能量与波强

- **瞬时能量密度**：$w_k = w_p = \dfrac{1}{2}\rho A^2\omega^2\sin^2\omega\left(t - \dfrac{x}{u}\right)$，总能量密度 $w = w_k + w_p = \rho A^2\omega^2\sin^2\omega\left(t - \dfrac{x}{u}\right)$（动能与势能同相位、同增同减，非孤立系统机械能不守恒！）。
- **平均能量密度**：$\bar{w} = \dfrac{1}{2}\rho A^2\omega^2$
- **波强（平均能流密度）**：$I = \bar{w}u = \dfrac{1}{2}\rho u A^2\omega^2$；**平均能流**：$\bar{P} = IS = \bar{w}uS$。

### 4. 电磁波核心公式

- **横波性质**：$\vec{E} \perp \vec{H} \perp \vec{u}$，三者成右手螺旋；同相位，且 $\sqrt{\varepsilon}E = \sqrt{\mu}H$（真空中 $E = cB$）。
- **波速与折射率**：$u = \dfrac{1}{\sqrt{\varepsilon\mu}} = \dfrac{c}{\sqrt{\varepsilon_r\mu_r}}$（真空 $c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}} \approx 3\times 10^8\ \mathrm{m/s}$），折射率 $n = \dfrac{c}{u} = \sqrt{\varepsilon_r\mu_r} \approx \sqrt{\varepsilon_r}$。
- **能量与坡印亭矢量**：
  - 能量密度：$w = w_e + w_m = \varepsilon E^2 = \mu H^2$
  - 坡印亭矢量（能流密度矢量）：$\vec{S} = \vec{E} \times \vec{H}$
  - 平均能流密度（波强）：$I = \bar{S} = \dfrac{1}{2}E_0 H_0 = \dfrac{1}{2}\sqrt{\dfrac{\varepsilon}{\mu}}E_0^2 = \dfrac{1}{2}\varepsilon u E_0^2$

### 5. 惠更斯原理、波的干涉、驻波与多普勒效应

- **惠更斯原理**：介质中任一波面上的各点都可看作发射球面子波的新波源，其后任一时刻这些子波的包络面构成新波面。
- **折射定律**：$\dfrac{\sin i}{\sin\gamma} = \dfrac{u_1}{u_2} = \dfrac{n_2}{n_1}$
- **波的干涉**：
  - 相干条件：频率相同、振动方向相同、相位差恒定。
  - 相位差：$\Delta\varphi = (\varphi_{20} - \varphi_{10}) - \dfrac{2\pi}{\lambda}(r_2 - r_1)$；合振幅 $A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\Delta\varphi}$。
  - 干涉加强：$\Delta\varphi = \pm 2k\pi$；干涉相消：$\Delta\varphi = \pm(2k+1)\pi$（$k = 0,1,2,\dots$）。
- **驻波**：两列振幅相同、相向传播的相干波叠加：
  $$y = \left[2A\cos\left(\dfrac{2\pi}{\lambda}x + \dfrac{\varphi_1 - \varphi_2}{2}\right)\right]\cos\left(\omega t + \dfrac{\varphi_1 + \varphi_2}{2}\right)$$
  - 相邻波腹（或波节）间距均为 $\dfrac{\lambda}{2}$；相邻波腹与波节间距 $\dfrac{\lambda}{4}$；波节两侧质点振动反相，同两波节间各点同相。
  - **半波损失**：波从波疏介质（$\rho u$ 小）垂直入射到波密介质（$\rho u$ 大）界面反射时，相位突变 $\pi$（波程差 $\pm\frac{\lambda}{2}$，界面为波节/固定端）；从波密到波疏无半波损失（界面为波腹/自由端）。
  - 两端固定弦线驻波：$L = n\dfrac{\lambda_n}{2} \Rightarrow \nu_n = n\dfrac{u}{2L} = \dfrac{n}{2L}\sqrt{\dfrac{T}{\eta}}$（$n=1,2,3,\dots$）。
- **机械波多普勒效应**：
  $$\nu = \dfrac{u + v_o}{u - v_s}\nu_0$$
  - **符号口诀**：波源 $S$ 与观察者 $O$ **相向靠近**时，$v_o$、$v_s$ 均取正（频率变高）；**背向远离**时均取负（频率变低）。若斜向运动，取沿连线方向的分速度。

---

## 第十二章 光学

### 1. 光的干涉基础与光程

- **光强叠加**：$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\cos\Delta\phi$（等光强 $I_1=I_2=I_0$ 时，$I = 4I_0\cos^2\dfrac{\Delta\phi}{2}$）。
- **光程与光程差**：$L = nr$；$\delta = L_2 - L_1$；$\Delta\phi = -\dfrac{2\pi}{\lambda_0}\delta$（$\lambda_0$ 为真空波长，介质中波长 $\lambda = \dfrac{\lambda_0}{n}$）。
  - 干涉相长（明纹）：$\delta = \pm k\lambda_0$；干涉相消（暗纹）：$\delta = \pm\left(k + \dfrac{1}{2}\right)\lambda_0$（$k=0,1,2,\dots$）。
  - **透镜不引入附加光程差**；光路中插入厚 $e$、折射率 $n$ 的薄片，该路光程增加 $(n - 1)e$。
- **光的半波损失**：光从光疏介质（$n_1$ 小）向光密介质（$n_2$ 大）垂直/掠入射反射时，有半波损失（附加光程差 $\pm\dfrac{\lambda_0}{2}$）；光密到光疏反射及所有折射均无半波损失。

### 2. 杨氏双缝干涉

- **光程差**：$\delta = d\sin\theta \approx d\dfrac{x}{D}$
- **明纹位置**：$x_{\text{明}} = \pm k\dfrac{D\lambda}{d}$；**暗纹位置**：$x_{\text{暗}} = \pm\left(k + \dfrac{1}{2}\right)\dfrac{D\lambda}{d}$（$k=0,1,2,\dots$）
- **相邻明（或暗）纹间距**：$\Delta x = \dfrac{D\lambda}{d}$
- **一缝前插折射率 $n$、厚 $e$ 薄片**：零级明纹向插片一侧平移 $\Delta l = \dfrac{D(n-1)e}{d}$，条纹间距不变。

### 3. 薄膜干涉与迈克耳孙干涉仪

- **平行平面薄膜（等倾干涉）**：上下表面反射光光程差
  $$\delta = 2n_2 d\cos\gamma + \delta_{\text{半}} = 2d\sqrt{n_2^2 - n_1^2\sin^2 i} + \delta_{\text{半}}$$
  - $\delta_{\text{半}}$ 判定：若 $n_1 < n_2 > n_3$ 或 $n_1 > n_2 < n_3$（仅一个界面有半波损失），取 $\delta_{\text{半}} = \dfrac{\lambda_0}{2}$；若 $n_1 < n_2 < n_3$ 或 $n_1 > n_2 > n_3$（两界面均有或均无），取 $\delta_{\text{半}} = 0$。
  - **增透膜**（$n_1 < n_2 < n_3$，正入射）：$2n_2 d = \left(k+\dfrac{1}{2}\right)\lambda_0$，最小厚度 $d_{\min} = \dfrac{\lambda_0}{4n_2}$。
  - **增反膜**（无半波损失时 $2n_2 d = k\lambda_0$，有半波损失时 $2n_2 d + \dfrac{\lambda_0}{2} = k\lambda_0$，最小厚度 $d_{\min} = \dfrac{\lambda_0}{4n_2}$）。
- **劈尖干涉（正入射，空气劈尖等）**：
  - 光程差（含半波损失）：$\delta = 2nd + \dfrac{\lambda_0}{2}$（棱边 $d=0$ 为暗纹）
  - 相邻明（或暗）纹对应厚度差：$\Delta d = \dfrac{\lambda_0}{2n}$
  - 相邻明（或暗）纹间距：$\Delta x = \dfrac{\lambda_0}{2n\theta}$
  - **检测平整度**：条纹向劈棱弯代表工件**凹陷**，背离劈棱弯代表**凸起**。
- **牛顿环**（平凸透镜曲率半径 $R$，正入射，中心接触点为暗斑）：
  - 光程差（空气中）：$\delta = 2d + \dfrac{\lambda_0}{2} \approx \dfrac{r^2}{R} + \dfrac{\lambda_0}{2}$
  - **暗环半径**：$r_k = \sqrt{kR\lambda_0}$（$k=0,1,2,\dots$，中心 $k=0$）
  - **明环半径**：$r_k = \sqrt{\left(k - \dfrac{1}{2}\right)R\lambda_0}$（$k=1,2,3,\dots$）
  - 若缝隙充满折射率 $n$ 的液体（且 $n < n_{\text{玻}}$，仍存在半波损失）：公式中 $\lambda_0$ 换为 $\dfrac{\lambda_0}{n}$。
- **迈克耳孙干涉仪**：
  - 反射镜平移 $\Delta d$，视场移过 $N$ 条条纹：$\Delta d = N\dfrac{\lambda_0}{2}$
  - 光路中垂直插入厚 $e$、折射率 $n$ 薄片（光往返两次）：$2(n - 1)e = N\lambda_0$

### 4. 光的衍射

- **单缝夫琅禾费衍射**（缝宽 $a$，透镜焦距 $f$）：
  - **暗纹条件**：$a\sin\phi = \pm k\lambda$（$k = 1,2,3,\dots$，**注意无 $k=0$**！）
  - **明纹条件**：$a\sin\phi = \pm\left(k + \dfrac{1}{2}\right)\lambda$（$k = 1,2,3,\dots$）；中央明纹中心 $\phi = 0$
  - **条纹宽度**：中央明纹宽 $\Delta x_0 = \dfrac{2f\lambda}{a}$，其余各级明纹宽 $\Delta x = \dfrac{f\lambda}{a}$
  - **光强分布**：$I_\phi = I_m\left(\dfrac{\sin\alpha}{\alpha}\right)^2$，$\alpha = \dfrac{\pi a\sin\phi}{\lambda}$
- **圆孔衍射与瑞利判据**（孔径 $D$）：
  - 爱里斑半角宽 / **最小分辨角**：$\delta_\phi = 1.22\dfrac{\lambda}{D}$
  - **分辨本领**：$R = \dfrac{1}{\delta_\phi} = \dfrac{D}{1.22\lambda}$
- **衍射光栅**（光栅常量 $d = a + b$，总缝数 $N$）：
  - **光栅方程（主极大）**：$d\sin\phi = \pm k\lambda$（$k=0,1,2,\dots$）
  - **斜入射光栅方程**（入射角 $\phi_0$）：$d(\sin\phi \pm \sin\phi_0) = \pm k\lambda$（入射与衍射在法线同侧取“$+$”，异侧取“$-$”）
  - **暗纹条件**：$d\sin\phi = \pm\dfrac{m\lambda}{N}$（$m \neq 0, N, 2N, \dots$，相邻两主极大间有 $N-1$ 条暗纹、$N-2$ 个次极大）
  - **缺级条件**：单缝暗纹与光栅主极大重合 $\Rightarrow k = \dfrac{d}{a}k'$（$k' = \pm 1, \pm 2,\dots$）
  - **最高级次**：$k_{\max} < \dfrac{d}{\lambda}$（向下取整；注意检验最高级是否恰好缺级！）
  - **光栅分辨本领**：$R = \dfrac{\lambda}{\Delta\lambda} = kN$
  - **光强分布**：$I = I_m\left(\dfrac{\sin\alpha}{\alpha}\right)^2\left(\dfrac{\sin\frac{N\delta}{2}}{\sin\frac{\delta}{2}}\right)^2$（$\alpha = \dfrac{\pi a\sin\phi}{\lambda}$，$\delta = \dfrac{2\pi d\sin\phi}{\lambda}$）
- **X射线晶体衍射（布拉格公式）**：
  $$2d\sin\phi = k\lambda \quad (k = 1,2,3,\dots)$$
  （$d$ 为晶面间距，$\phi$ 为**掠射角**即入射光线与晶面的夹角！）

### 5. 光的偏振

- **自然光过偏振片**：出射为线偏振光，光强减半 $I_1 = \dfrac{1}{2}I_0$。
- **马吕斯定律**（线偏振光 $I_0$ 过偏振片，透振方向夹角 $\alpha$）：$I = I_0\cos^2\alpha$
- **部分偏振光分解**：$I_i = I_n + I_p$（自然光 + 线偏振光），旋转检偏器时 $I_{\max} = \dfrac{1}{2}I_n + I_p$，$I_{\min} = \dfrac{1}{2}I_n$。
- **布儒斯特定律**（光由 $n_1$ 射向 $n_2$）：
  $$\tan i_B = \dfrac{n_2}{n_1},\qquad i_B + \gamma_B = \dfrac{\pi}{2}$$
  - 以布儒斯特角 $i_B$ 入射时，**反射光为完全线偏振光**（光矢量垂直于入射面），折射光仍为部分偏振光，反射光与折射光互相垂直。
- **双折射与波晶片**（光轴平行晶面，厚度 $d$）：
  - o光与e光光程差：$\Delta L = |n_o - n_e|d$；相位差：$\delta = \dfrac{2\pi}{\lambda_0}|n_o - n_e|d$
  - **$\dfrac{1}{4}$ 波片**：$|n_o - n_e|d = \left(k + \dfrac{1}{4}\right)\lambda_0$（$\delta = (2k+1)\dfrac{\pi}{2}$；线偏振光与光轴成 $45^\circ$ 入射 $\leftrightarrow$ 圆偏振光，任意角 $\leftrightarrow$ 椭圆偏振光）
  - **$\dfrac{1}{2}$ 波片**：$|n_o - n_e|d = \left(k + \dfrac{1}{2}\right)\lambda_0$（$\delta = (2k+1)\pi$；线偏振光振动面绕光轴对称旋转 $2\theta$）

---

## 第十三章 量子物理基础

### 1. 黑体辐射与普朗克量子假说

- **斯特藩-玻耳兹曼定律**：$M_B(T) = \sigma T^4$（$\sigma = 5.67\times 10^{-8}\ \mathrm{W\cdot m^{-2}\cdot K^{-4}}$）
- **维恩位移定律**：$\lambda_m T = b$（$b = 2.898\times 10^{-3}\ \mathrm{m\cdot K}$）
- **普朗克能量子假设**：振子能量分立 $\varepsilon = nh\nu$，最小能量子 $\varepsilon = h\nu$。
- **普朗克辐射公式**：$M_{B\lambda}(T) = \dfrac{2\pi hc^2\lambda^{-5}}{e^{hc/\lambda kT} - 1}$

### 2. 光电效应与爱因斯坦光子理论

- **光子能量与动量**：$\varepsilon = h\nu = \dfrac{hc}{\lambda}$，$p = \dfrac{h}{\lambda} = \dfrac{h\nu}{c}$，$m = \dfrac{h\nu}{c^2}$（静质量 $m_0 = 0$）
- **光电效应方程**：$h\nu = A + \dfrac{1}{2}mv_m^2$（$A$ 为金属逸出功）
- **遏止电压**：$eU_a = \dfrac{1}{2}mv_m^2 = h\nu - A$
- **红限频率与截止波长**：$\nu_0 = \dfrac{A}{h}$，$\lambda_0 = \dfrac{hc}{A}$

### 3. 康普顿散射

- **康普顿散射公式**：
  $$\Delta\lambda = \lambda - \lambda_0 = \dfrac{h}{m_0 c}(1 - \cos\theta) = \dfrac{2h}{m_0 c}\sin^2\dfrac{\theta}{2} = \lambda_c(1 - \cos\theta)$$
- **电子康普顿波长**：$\lambda_c = \dfrac{h}{m_0 c} = 0.00243\ \mathrm{nm}$（课件常取 $0.0024\ \mathrm{nm}$）
- **反冲电子动能**（能量守恒）：$E_k = h\nu_0 - h\nu = hc\left(\dfrac{1}{\lambda_0} - \dfrac{1}{\lambda}\right)$

### 4. 氢原子光谱与玻尔理论

- **波数公式**：$\tilde{\nu} = \dfrac{1}{\lambda} = R_H\left(\dfrac{1}{k^2} - \dfrac{1}{n^2}\right)$（$n > k$，$R_H = 1.097\times 10^7\ \mathrm{m^{-1}}$；$k=1$ 赖曼系紫外，$k=2$ 巴耳末系可见光，$k=3$ 帕邢系红外）
- **玻尔三条假设**：
  1. 定态假设：电子在分立轨道上不辐射电磁波；
  2. 频率条件：$h\nu = |E_n - E_k|$；
  3. 角动量量子化：$L = mvr = n\dfrac{h}{2\pi} = n\hbar$（$n=1,2,3,\dots$）。
- **氢原子轨道半径与能级**：
  $$r_n = n^2 r_1\ (r_1 = 0.0529\ \mathrm{nm}),\qquad E_n = \dfrac{E_1}{n^2} = -\dfrac{13.6}{n^2}\ \mathrm{eV}$$

### 5. 德布罗意物质波与不确定关系

- **德布罗意关系**：$\varepsilon = h\nu$，$p = \dfrac{h}{\lambda} \Rightarrow \lambda = \dfrac{h}{p} = \dfrac{h}{mv}$
- **经电压 $U$ 加速的带电粒子**（非相对论）：$\lambda = \dfrac{h}{\sqrt{2mqU}}$（对电子 $\lambda \approx \dfrac{1.226}{\sqrt{U}}\ \mathrm{nm}$）；相对论时 $p = \sqrt{2m_0 E_k + \dfrac{E_k^2}{c^2}}$。
- **海森伯不确定关系**：
  $$\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2},\qquad \Delta E\,\Delta t \ge \dfrac{\hbar}{2} \quad \left(\hbar = \dfrac{h}{2\pi}\right)$$
  （做估算题时课件有时也写作 $\Delta x\,\Delta p_x \ge \hbar$ 或 $\ge h$，看清题目给定或用 $\dfrac{\hbar}{2}$）

### 6. 波函数、定态薛定谔方程与一维无限深势阱

- **波函数统计解释**：$|\Psi(\vec{r}, t)|^2$ 为 $t$ 时刻在 $\vec{r}$ 处单位体积内粒子出现的**概率密度**；
  - 归一化条件：$\displaystyle\int_{-\infty}^{+\infty}|\Psi|^2\,\mathrm{d}V = 1$
  - 标准条件：**单值、有限、连续**。
- **定态薛定谔方程**：
  - 三维：$\nabla^2\psi + \dfrac{2m}{\hbar^2}(E - V)\psi = 0$
  - 一维：$\dfrac{\mathrm{d}^2\psi}{\mathrm{d}x^2} + \dfrac{2m}{\hbar^2}[E - V(x)]\psi = 0$
- **一维无限深势阱**（$0 < x < a$ 内 $V=0$，阱外 $V=\infty$）：
  - 定态波函数：$\psi_n(x) = \sqrt{\dfrac{2}{a}}\sin\dfrac{n\pi x}{a}\quad (n = 1,2,3,\dots)$
  - 能量本征值：$E_n = \dfrac{h^2}{8ma^2}n^2 = \dfrac{\pi^2\hbar^2}{2ma^2}n^2\quad (n = 1,2,3,\dots)$
  - 概率计算：区间 $[x_1, x_2]$ 概率 $P = \displaystyle\int_{x_1}^{x_2} \dfrac{2}{a}\sin^2\dfrac{n\pi x}{a}\,\mathrm{d}x$（用 $\sin^2\theta = \dfrac{1-\cos 2\theta}{2}$ 积分！）。

### 7. 氢原子量子力学结论、电子自旋与四个量子数

- **氢原子三个量子数与量子化规律**：
  - **主量子数 $n$**（$n = 1,2,3,\dots$）：决定能量 $E_n = -\dfrac{13.6}{n^2}\ \mathrm{eV}$；
  - **副量子数（角量子数）$l$**（$l = 0,1,2,\dots,n-1$，对应 $s,p,d,f$）：决定轨道角动量大小 $L = \sqrt{l(l+1)}\hbar$；
  - **磁量子数 $m_l$**（$m_l = 0, \pm 1, \dots, \pm l$，共 $2l+1$ 个值）：决定角动量空间取向 $L_z = m_l\hbar$。
- **电子自旋**：
  - 自旋量子数 $s = \dfrac{1}{2}$，自旋角动量大小 $S = \sqrt{s(s+1)}\hbar = \dfrac{\sqrt{3}}{2}\hbar$；
  - **自旋磁量子数 $m_s$**（$m_s = \pm\dfrac{1}{2}$）：自旋角动量空间分量 $S_z = m_s\hbar = \pm\dfrac{1}{2}\hbar$。
- **原子的核外电子排布**：
  - **泡利不相容原理**：同一原子中不能有两个电子处于完全相同的量子态（四个量子数 $(n,l,m_l,m_s)$ 不能全同）。
  - **能量最小原理**：基态原子中电子优先占据能量最低的量子态（$1s \to 2s \to 2p \to 3s \to 3p \to 4s \to 3d \to 4p \dots$）。
  - **壳层最大电子数**：主壳层（同一 $n$）最多 $Z_n = 2n^2$ 个；支壳层（同一 $n,l$）最多 $2(2l+1)$ 个。

---

## 附：做题常用物理常量速查

| 常量                        | 符号与数值                                                                                                        |
|:--------------------------- |:----------------------------------------------------------------------------------------------------------------- |
| 摩尔气体常量                | $R = 8.31\ \mathrm{J\cdot mol^{-1}\cdot K^{-1}}$                                                                  |
| 玻耳兹曼常量                | $k = 1.38\times 10^{-23}\ \mathrm{J\cdot K^{-1}}$                                                                 |
| 阿伏伽德罗常量              | $N_A = 6.02\times 10^{23}\ \mathrm{mol^{-1}}$                                                                     |
| 真空光速                    | $c = 3.00\times 10^8\ \mathrm{m\cdot s^{-1}}$                                                                     |
| 普朗克常量                  | $h = 6.63\times 10^{-34}\ \mathrm{J\cdot s}$，$\hbar = \dfrac{h}{2\pi} = 1.055\times 10^{-34}\ \mathrm{J\cdot s}$ |
| 基本电荷 / 电子质量         | $e = 1.60\times 10^{-19}\ \mathrm{C}$，$m_e = 9.11\times 10^{-31}\ \mathrm{kg}$                                   |
| 能量换算                    | $1\ \mathrm{eV} = 1.60\times 10^{-19}\ \mathrm{J}$，$hc \approx 1240\ \mathrm{eV\cdot nm}$                        |
| 斯特藩 / 维恩常量           | $\sigma = 5.67\times 10^{-8}\ \mathrm{W\cdot m^{-2}\cdot K^{-4}}$，$b = 2.898\times 10^{-3}\ \mathrm{m\cdot K}$   |
| 电子康普顿波长 / 里德伯常量 | $\lambda_c = 0.00243\ \mathrm{nm}$，$R_H = 1.097\times 10^7\ \mathrm{m^{-1}}$                                     |
