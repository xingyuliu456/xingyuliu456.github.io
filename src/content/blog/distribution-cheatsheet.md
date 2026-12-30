---
title: 分布函数速查
publishDate: '2026-11-29 22:39:00'
description: 一维与二维常见概率分布的极简速查表：包含核心公式、期望方差、关键性质与简明推导。
tags:
- 概率论
- 常见分布
- 速查
language: 中文
draft: false
comment: false
updatedDate: '2026-11-29 22:45:35'
heroImage:
  src: './assets/cover-distribution-cheatsheet.webp'
  alt: '多条常见概率分布玻璃曲线抽象封面'
  color: '#7C6FD6'
---

## 速查总表

| 分布 | 记号 | 分布律 / 概率密度 | 期望 $E(X)$ | 方差 $D(X)$ |
| :--- | :--- | :--- | :--- | :--- |
| **二项分布** | $B(n,p)$ | $P(X=k)=C_n^k p^k(1-p)^{n-k}\;(k=0,\dots,n)$ | $np$ | $np(1-p)$ |
| **泊松分布** | $\pi(\lambda)$ | $P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}\;(k=0,1,\dots)$ | $\lambda$ | $\lambda$ |
| **均匀分布** | $U(a,b)$ | $f(x)=\dfrac{1}{b-a}\;(a<x<b)$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ |
| **指数分布** | $E(\lambda)$ | $f(x)=\lambda e^{-\lambda x}\;(x>0)$ | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ |
| **正态分布** | $N(\mu,\sigma^2)$ | $f(x)=\dfrac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |

---

## 一、一维常见分布

### 1. 二项分布 $B(n, p)$

- **核心性质**：
  - $n=1$ 时退化为 0-1 分布（$E=p,\,D=p(1-p)$）。
  - 众数在 $(n+1)p-1 \le k \le (n+1)p$ 之间；可加性：$X\sim B(n,p),\;Y\sim B(m,p)$ 独立 $\implies X+Y\sim B(n+m,p)$。
  - 极限关系：超几何分布（$N$ 很大）$\to$ 二项分布 $\to$ 泊松分布（$n$ 大 $p$ 小，$\lambda=np$）。
- **期望方差简推**：把 $X$ 拆成 $n$ 个独立的 0-1 分布之和 $X=\sum_{i=1}^n X_i$，则
  $$E(X)=\sum_{i=1}^n E(X_i)=np,\qquad D(X)=\sum_{i=1}^n D(X_i)=np(1-p)$$

### 2. 泊松分布 $\pi(\lambda)$

- **核心性质**：
  - $E(X)=D(X)=\lambda$（唯一均值等于方差的常见分布），$E(X^2)=\lambda^2+\lambda$。
  - 可加性：$X\sim\pi(\lambda_1),\;Y\sim\pi(\lambda_2)$ 独立 $\implies X+Y\sim\pi(\lambda_1+\lambda_2)$。
  - 泊松近似条件：一般 $n\ge 20,\;p\le 0.05$ 时，可用 $\pi(np)$ 近似 $B(n,p)$。
- **期望方差简推**（阶乘降阶法）：
  $$E(X)=\sum_{k=1}^\infty k\frac{\lambda^k}{k!}e^{-\lambda}=\lambda e^{-\lambda}\sum_{k=1}^\infty\frac{\lambda^{k-1}}{(k-1)!}=\lambda$$
  $$E[X(X-1)]=\sum_{k=2}^\infty k(k-1)\frac{\lambda^k}{k!}e^{-\lambda}=\lambda^2 \implies D(X)=E[X(X-1)]+E(X)-[E(X)]^2=\lambda^2+\lambda-\lambda^2=\lambda$$

### 3. 均匀分布 $U(a, b)$

- **核心性质**：
  - 分布函数：$F(x)=\dfrac{x-a}{b-a}\;(a\le x<b)$。
  - 落入子区间 $(c,d)\subset(a,b)$ 的概率为 $\dfrac{d-c}{b-a}$，只与长度有关、与位置无关；平移区间不改变方差。
- **期望方差简推**：
  $$E(X)=\int_a^b \frac{x}{b-a}\,dx=\frac{a+b}{2},\qquad E(X^2)=\int_a^b \frac{x^2}{b-a}\,dx=\frac{a^2+ab+b^2}{3}$$
  $$D(X)=E(X^2)-[E(X)]^2=\frac{a^2+ab+b^2}{3}-\frac{(a+b)^2}{4}=\frac{(b-a)^2}{12}$$

### 4. 指数分布 $E(\lambda)$

- **核心性质**：
  - 分布函数：$F(x)=1-e^{-\lambda x}\;(x\ge 0)$；生存函数（尾概率）：$P(X>x)=e^{-\lambda x}\;(x>0)$。
  - **无记忆性**：$P(X>s+t\mid X>s)=P(X>t)$（连续分布中独有）。
  - 标准差等于期望：$\sqrt{D(X)}=E(X)=\frac{1}{\lambda}$；若 $X\sim E(\alpha),Y\sim E(\beta)$ 独立，则 $\min\{X,Y\}\sim E(\alpha+\beta)$。
- **期望方差简推**（换元 $t=\lambda x$，利用 $\int_0^{+\infty} t^k e^{-t}\,dt=k!$）：
  $$E(X)=\frac{1}{\lambda}\int_0^{+\infty} t e^{-t}\,dt=\frac{1}{\lambda},\qquad E(X^2)=\frac{1}{\lambda^2}\int_0^{+\infty} t^2 e^{-t}\,dt=\frac{2}{\lambda^2}\implies D(X)=\frac{2}{\lambda^2}-\frac{1}{\lambda^2}=\frac{1}{\lambda^2}$$

### 5. 正态分布 $N(\mu, \sigma^2)$

- **核心性质**：
  - 曲线关于 $x=\mu$ 对称，峰值 $\frac{1}{\sqrt{2\pi}\sigma}$，拐点 $x=\mu\pm\sigma$；$\mu$ 决定位置，$\sigma$ 决定胖瘦（第二参数是方差 $\sigma^2$）。
  - 标准化：$Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$，$F(x)=\Phi\!\left(\dfrac{x-\mu}{\sigma}\right)$，且 $\Phi(-x)=1-\Phi(x)$。
  - 线性组合仍正态：独立时 $\sum a_i X_i\sim N(\sum a_i\mu_i,\;\sum a_i^2\sigma_i^2)$；$Z\sim N(0,1)\implies Z^2\sim\chi^2(1)$。
  - $3\sigma$ 原则：$1\sigma / 2\sigma / 3\sigma$ 内概率约为 $68.26\% / 95.44\% / 99.74\%$。
- **期望方差简推**（令 $y=\frac{x-\mu}{\sigma}$）：
  $$E(X)=\int_{-\infty}^{+\infty}(\mu+\sigma y)\varphi(y)\,dy=\mu+0=\mu\quad\text{（奇函数积分为 0）}$$
  $$D(X)=\sigma^2\int_{-\infty}^{+\infty} y^2\varphi(y)\,dy=\frac{\sigma^2}{\sqrt{2\pi}}\left[\left.-ye^{-y^2/2}\right|_{-\infty}^{+\infty}+\int_{-\infty}^{+\infty} e^{-y^2/2}\,dy\right]=\sigma^2$$

---

## 二、二维常见分布

### 1. 二维均匀分布 $(X, Y) \sim U(G)$

- **核心性质**：
  - 联合密度：$f(x,y)=\dfrac{1}{A}\;((x,y)\in G,\; A=S_G)$，区域概率直接等于**面积比** $P((X,Y)\in G_1)=\dfrac{A_1}{A}$。
  - **矩形域** $G=[a,b]\times[c,d]$：$X\sim U(a,b),\;Y\sim U(c,d)$ 且**相互独立**。
  - **非矩形域**（如圆盘、三角形）：$X,Y$ **不独立**，且边缘分布**一般不再是均匀分布**。
- **圆盘域 $x^2+y^2\le r^2$ 简推**：
  - 固定 $x$ 对 $y\in[-\sqrt{r^2-x^2},\sqrt{r^2-x^2}]$ 积分得边缘密度 $f_X(x)=\dfrac{2\sqrt{r^2-x^2}}{\pi r^2}$（非均匀），条件密度 $f_{X\mid Y}(x\mid y)=\dfrac{1}{2\sqrt{r^2-y^2}}$（仍为一维均匀）。
  - 由对称性 $E(X)=E(Y)=0,\; E(XY)=0$（不相关但不独立）；极坐标算二阶矩 $E(X^2+Y^2)=\frac{1}{\pi r^2}\int_0^{2\pi}d\theta\int_0^r \rho^3 d\rho=\frac{r^2}{2}$，故 $D(X)=D(Y)=\dfrac{r^2}{4}$。

### 2. 二维正态分布 $(X, Y) \sim N(\mu_1, \sigma_1^2;\; \mu_2, \sigma_2^2;\; \rho)$

- **核心性质**：
  - 联合密度：
    $$f(x,y)=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\!\left\{-\frac{1}{2(1-\rho^2)}\left[\frac{(x-\mu_1)^2}{\sigma_1^2}-2\rho\frac{(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\right]\right\}$$
  - 参数直接对应数字特征：$E(X)=\mu_1,\;D(X)=\sigma_1^2,\;E(Y)=\mu_2,\;D(Y)=\sigma_2^2,\;\rho_{XY}=\rho,\;\text{cov}(X,Y)=\rho\sigma_1\sigma_2$。
  - 边缘分布仍为一维正态：$X\sim N(\mu_1,\sigma_1^2),\;Y\sim N(\mu_2,\sigma_2^2)$（**与 $\rho$ 无关**）。
  - 条件分布仍为正态：$Y\mid (X=x)\sim N\!\left(\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1),\;\sigma_2^2(1-\rho^2)\right)$。
  - **独有等价**：$X,Y$ **相互独立 $\iff$ 不相关 $\iff \rho=0$**。
- **简明推导**（标准化配方）：令 $s=\frac{x-\mu_1}{\sigma_1},\;t=\frac{y-\mu_2}{\sigma_2}$，指数项拆分为：
  $$\frac{s^2-2\rho st+t^2}{1-\rho^2}=s^2+\frac{(t-\rho s)^2}{1-\rho^2}$$
  于是 $f(x,y)$ 分解为“只含 $x$ 的 $N(\mu_1,\sigma_1^2)$ 密度 $\times$ 关于 $y$ 的 $N(\mu_2+\rho\frac{\sigma_2}{\sigma_1}(x-\mu_1),\sigma_2^2(1-\rho^2))$ 密度”：对 $y$ 积分即得边缘分布，相除即得条件分布；当 $\rho=0$ 时交叉项消失，密度直接分解为 $f_X(x)f_Y(y)$，故独立与 $\rho=0$ 等价。
