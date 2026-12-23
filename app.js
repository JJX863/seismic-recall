"use strict";

const STORAGE_KEY = "seismic-recall-state-v1";
const ROUND_SIZE = 8;
const CHAPTER_ROUND_SIZE = 6;
const MASTERY_MAX = 4;

const MODULES = [
  {
    id: "waves",
    name: "波动与速度",
    description: "波动方程、弹性参数以及P波和S波速度。",
  },
  {
    id: "interfaces",
    name: "射线与界面",
    description: "射线近似、全反射、反射系数、振幅与能量。",
  },
  {
    id: "surface",
    name: "面波与频散",
    description: "体波面波差异、形成机制、相速度与群速度。",
  },
  {
    id: "signals",
    name: "信号与噪声",
    description: "傅里叶滤波、互相关、拉伸法和单双台监测。",
  },
  {
    id: "inverse",
    name: "层析与反演",
    description: "敏感度矩阵、平滑阻尼与分辨率测试。",
  },
];

const CONCEPTS = [
  {
    id: "wave_equation",
    module: "waves",
    label: "波动方程",
    memory:
      "位移产生应变，应变经弹性关系产生应力，应力的空间变化再与惯性联系，形成波动方程。",
    questions: [
      {
        kind: "choice",
        prompt: "下面哪条逻辑链最准确地概括了弹性介质波动方程的来源？",
        options: [
          "位移变化 → 应变 → 应力 → 净弹性力 → 与惯性联系",
          "密度变化 → 频率变化 → 波速固定 → 形成波动",
          "自由面反射 → 波型转换 → 能量守恒 → 形成波动",
          "波前干涉 → 相速度变化 → 群速度变化 → 形成波动",
        ],
        answer: 0,
        explanation:
          "波动方程把介质的弹性恢复作用与惯性联系起来。应力是应变经胡克定律产生的，应力的空间变化又形成净弹性力。",
      },
      {
        kind: "choice",
        prompt:
          "保持弹性模量不变，只增大均匀介质的密度，P波和S波速度通常怎样变化？",
        options: [
          "两者都增大，因为质量增强传播",
          "两者都减小，因为惯性增大",
          "P波增大、S波减小",
          "只要介质仍为弹性体，两者都不变",
        ],
        answer: 1,
        explanation:
          "速度平方由弹性模量与密度之比决定。密度代表惯性，惯性增大而弹性恢复能力不变时，两类体波速度都会降低。",
      },
      {
        kind: "recall",
        prompt: "不看资料，说明波动方程的物理意义，并解释为什么均匀各向同性介质中会出现P波和S波。",
        reference:
          "局部变形产生应变和应力，应力空间变化形成净弹性力，与惯性共同决定扰动传播。无旋与无散分量对应两类独立响应：P波含压缩和剪切恢复，S波由剪切恢复控制。",
        keywords: ["应变与应力", "弹性恢复", "惯性", "P/S分量"],
      },
    ],
  },
  {
    id: "wave_speed",
    module: "waves",
    label: "P、S波速度",
    memory:
      "速度由“刚度 / 惯性”决定；P波同时利用压缩和剪切恢复，S波主要由剪切模量控制。",
    questions: [
      {
        kind: "choice",
        prompt: "在常见、稳定的均匀各向同性弹性介质中，为什么通常 vP > vS？",
        options: [
          "P波的质点沿传播方向运动，路径更直",
          "P波受密度影响，S波不受密度影响",
          "P波同时涉及体积压缩和剪切恢复，S波主要涉及剪切恢复",
          "S波必须经过自由面才能传播",
        ],
        answer: 2,
        explanation:
          "vP 的平方含体积模量和剪切模量，vS 的平方只由剪切模量控制，因此通常 vP 更大。",
      },
      {
        kind: "choice",
        prompt: "理想流体中的剪切模量 μ = 0。关于波传播，哪项正确？",
        options: [
          "只能传播S波",
          "P波和S波速度相同",
          "可以传播压缩波，但不能传播S波",
          "任何机械波都无法传播",
        ],
        answer: 2,
        explanation:
          "流体没有抗剪恢复能力，vS = √(μ/ρ) = 0；压缩扰动仍能作为纵波传播。",
      },
      {
        kind: "recall",
        prompt: "用自己的话解释：弹性模量和密度分别怎样控制波速？为什么流体不能传播S波？",
        reference:
          "弹性模量越大，恢复变形越快，波速越高；密度越大，惯性越大，波速越低。S波依赖剪切恢复，而理想流体 μ = 0，没有剪切恢复力，因此不能传播S波。",
        keywords: ["刚度/惯性", "v² ∝ 模量/密度", "μ = 0", "无剪切恢复"],
      },
    ],
  },
  {
    id: "ray_theory",
    module: "interfaces",
    label: "射线理论",
    memory:
      "射线理论是高频、短波长近似的几何理论：擅长走时和路径，基本理论本身不确定完整振幅。",
    questions: [
      {
        kind: "choice",
        prompt: "射线理论在研究生地震学课程中最准确的定位是什么？",
        options: [
          "适用于所有波长的精确波动解",
          "把波动方程在高频、短波长极限下化为几何传播理论",
          "只用于描述面波的质点运动",
          "专门根据振幅反演衰减结构的方法",
        ],
        answer: 1,
        explanation:
          "射线理论从高频渐近出发，用波前面和射线描述主要传播路径与走时。",
      },
      {
        kind: "choice",
        prompt:
          "地震波波长为 20 km，目标构造尺度只有约 10 km。此时直接使用简单射线理论最可能遇到什么问题？",
        options: [
          "射线速度会自动等于光速",
          "自动得到完整尾波",
          "高频近似不再良好，衍射和有限频率效应会变得重要",
          "所有波都只能成为面波",
        ],
        answer: 2,
        explanation:
          "射线近似要求波长远小于结构和界面尺度。波长与尺度相当时，不能忽略衍射等完整波场效应。",
      },
      {
        kind: "recall",
        prompt: "说明射线理论的两个适用条件、它能提供的量，以及为什么基本射线理论不能单独确定振幅。",
        reference:
          "适用条件是高频、短波长，即波长远小于速度结构变化尺度和界面尺度。它主要给波前、射线路径和走时。振幅还需要几何扩散、反射透射与转换系数、衰减、散射和震源辐射等。",
        keywords: ["高频/短波长", "路径与走时", "几何扩散", "衰减与散射"],
      },
    ],
  },
  {
    id: "total_reflection",
    module: "interfaces",
    label: "全反射与首波",
    memory:
      "全反射的前提是高速层到低速层的波速反差；临界入射在低速侧产生折射角 90°，并联系首波。",
    questions: [
      {
        kind: "choice",
        prompt: "形成体波全反射所需的速度条件是哪一项？",
        options: [
          "从低速介质射向高速介质",
          "从高速介质射向低速介质",
          "两侧速度必须完全相等",
          "只由密度决定，与两侧速度无关",
        ],
        answer: 1,
        explanation:
          "从高速介质进入低速介质时，低速侧的折射角会先增大到 90°，对应临界角；继续增大入射角即可发生该波型的全反射。",
      },
      {
        kind: "choice",
        prompt: "临界折射与全反射在折射地震勘探中的典型联系是什么？",
        options: [
          "形成沿高速层附近传播的首波或临界折射波",
          "消除所有转换S波",
          "使面波变成体波",
          "使波速不再由介质结构控制",
        ],
        answer: 0,
        explanation:
          "折射角接近 90° 时，界面附近形成首波或临界折射波，它的走时可约束高速层速度。",
      },
      {
        kind: "recall",
        prompt: "回答全反射的条件、临界角的含义，并指出回答P波问题时为什么还要考虑反射P波和转换S波。",
        reference:
          "条件通常是波从高速介质射向低速介质。折射角达到90°的入射角为对应波型的临界角；超过后该成分不能继续透射为体波。弹性界面还允许P/S转换，P波入射需分别讨论反射P波、反射S波和透射波型的边界条件。",
        keywords: ["高速到低速", "折射角90°", "临界角", "P/S转换"],
      },
    ],
  },
  {
    id: "reflection_coefficient",
    module: "interfaces",
    label: "反射系数",
    memory:
      "反射不由某个单一参数决定：速度、密度、入射角、波型、偏振和转换都参与。",
    questions: [
      {
        kind: "choice",
        prompt: "关于一般弹性界面的反射系数，下面哪组因素会共同影响它？",
        options: [
          "只取决于两侧P波速度",
          "只取决于密度",
          "两侧P/S波速度、密度、入射角、波型和偏振",
          "只取决于震中距和接收台站编号",
        ],
        answer: 2,
        explanation:
          "一般弹性界面的反射、透射和波型转换必须用速度、密度、入射角、波型及偏振共同描述。",
      },
      {
        kind: "choice",
        prompt: "在最简单的正入射纵波标量情形下，声阻抗差为何能帮助理解反射强弱？",
        options: [
          "阻抗差越大，通常反射越强",
          "阻抗差越大，反射恒为零",
          "两侧阻抗相等时反射恒为 100%",
          "声阻抗只与入射角有关",
        ],
        answer: 0,
        explanation:
          "正入射时 R=(Z2-Z1)/(Z2+Z1)，Z=ρv。阻抗差越大，反射通常越强；但这是特例，不能代替一般弹性界面关系。",
      },
      {
        kind: "recall",
        prompt: "为什么不可以说“反射系数只由两侧波速差决定”？请至少说出四个控制因素。",
        reference:
          "反射系数反映入射波与反射波振幅比。其大小和符号受两侧速度、密度、入射角、入射波型和偏振控制，还受边界条件、P/S转换、各向异性与衰减影响。",
        keywords: ["速度与密度", "入射角", "波型与偏振", "波型转换"],
      },
    ],
  },
  {
    id: "amplitude_energy",
    module: "interfaces",
    label: "振幅与能量",
    memory:
      "振幅是震源、传播和接收因素的乘积；行波中动能与势能交替转化，平均贡献通常相等。",
    questions: [
      {
        kind: "choice",
        prompt: "下面哪组因素都可能让同一事件在不同台站表现出不同振幅？",
        options: [
          "辐射花样、几何扩散、衰减和局部场地放大",
          "只有震中距",
          "只有介质密度",
          "只有地震发生的年份",
        ],
        answer: 0,
        explanation:
          "观测振幅受到震源辐射、几何扩散、界面系数、波型转换、吸收散射、聚焦和接收场地条件共同影响。",
      },
      {
        kind: "choice",
        prompt: "对于理想无损弹性介质中的行波，关于动能和弹性势能，哪项最准确？",
        options: [
          "只有动能，没有势能",
          "两者完全独立，不能相互转化",
          "二者交替转化，时间平均贡献通常相等",
          "势能始终大于动能，因此波速不衰减",
        ],
        answer: 2,
        explanation:
          "机械波中动能和弹性势能随时间相互转化；对理想行波作时间平均时，两者的平均贡献相等。",
      },
      {
        kind: "recall",
        prompt: "列出至少五个影响地震波振幅的环节，并解释动能、势能和能流的关系。",
        reference:
          "可从震源辐射、几何扩散、反射透射与转换、非弹性衰减、散射、聚焦、自由面与场地放大、仪器响应中作答。动能和势能交替转化，无损行波平均贡献相等；能流描述单位时间通过单位面积的机械能，与振幅平方有关。",
        keywords: ["震源辐射", "扩散/衰减", "自由面", "动能=势能(平均)", "能流"],
      },
    ],
  },
  {
    id: "surface_basics",
    module: "surface",
    label: "体波与面波",
    memory:
      "体波在介质内部传播；面波受自由面和层状结构束缚，振幅随深度衰减并具有深度选择性。",
    questions: [
      {
        kind: "choice",
        prompt: "关于瑞利波与勒夫波的典型质点运动，哪项正确？",
        options: [
          "瑞利波是SH型，勒夫波是P-SV型",
          "瑞利波主要由P-SV耦合形成，勒夫波是SH型",
          "两者都只能沿上下方向振动",
          "两者质点运动完全相同",
        ],
        answer: 1,
        explanation:
          "瑞利波在传播与垂向平面中具有椭圆运动，涉及P-SV耦合；勒夫波是水平横向的SH型运动。",
      },
      {
        kind: "choice",
        prompt: "“面波波前面大致与自由面垂直”最准确地说明了什么？",
        options: [
          "面波质点的运动一定上下振动",
          "面波主要沿地表附近水平传播，等相位面大致竖直",
          "面波不能随深度衰减",
          "面波速度与地下结构无关",
        ],
        answer: 1,
        explanation:
          "波前与质点运动不是同一个概念。面波传播方向沿地表，等相位波前面可大致竖直，与自由面近似垂直。",
      },
      {
        kind: "recall",
        prompt: "从传播区域、典型波型、速度和频散四方面比较体波与面波。",
        reference:
          "体波主要穿过介质内部，典型为P、S波，速度通常较高，在均匀无损理想介质中不明显频散。面波靠近自由面和界面传播，典型为瑞利、勒夫波，振幅随深度衰减，速度通常较慢，在层状地球中通常明显频散。",
        keywords: ["内部/表面附近", "P,S/Rayleigh,Love", "通常较慢", "层状频散"],
      },
    ],
  },
  {
    id: "surface_formation",
    module: "surface",
    label: "面波形成",
    memory:
      "面波不是另一种独立震源，而是体波在自由面和层界面反复反射、转换、干涉后形成的导波。",
    questions: [
      {
        kind: "choice",
        prompt: "下列关于面波形成机制的表述，哪项最符合课程要求？",
        options: [
          "面波与所有体波完全无关",
          "体波在自由面和层界面反复反射、转换和干涉，形成表面导波",
          "面波只由仪器噪声产生",
          "面波由重力单独产生，与弹性无关",
        ],
        answer: 1,
        explanation:
          "面波是满足边界条件的耦合波场，可由体波反射、转换与干涉理解，能量束缚在表面附近。",
      },
      {
        kind: "choice",
        prompt: "为什么均匀弹性半空间通常不能形成勒夫波？",
        options: [
          "因为半空间没有SH运动",
          "因为缺少速度反差和低速层，无法把SH能量困在表面附近",
          "因为密度处处相同",
          "因为自由面会消除所有水平运动",
        ],
        answer: 1,
        explanation:
          "勒夫波需要层状速度反差来约束SH波；通常需要覆盖在较快半空间上的低速层。",
      },
      {
        kind: "recall",
        prompt: "解释“体波叠加、干涉形成面波”，并说明P波速度、S波速度、密度和层状结构各起什么作用。",
        reference:
          "体波到达自由面并在层间多次反射、转换、干涉，在边界条件下形成随深度衰减的导波。P、S速度和密度决定边界响应、相速度与模态；S速度对比对勒夫波尤其关键，瑞利波受P/S速度比和密度结构控制，层状结构使不同波长在不同深度取样。",
        keywords: ["自由面", "反射/转换/干涉", "导波", "速度与密度/层状"],
      },
    ],
  },
  {
    id: "dispersion",
    module: "surface",
    label: "频散与波速",
    memory:
      "相速度追踪相位，群速度追踪波包；层状地球中不同波长取样深度不同，所以面波频散。",
    questions: [
      {
        kind: "choice",
        prompt: "相速度和群速度最恰当的区分是什么？",
        options: [
          "相速度是波包整体速度，群速度是单个波峰速度",
          "相速度追踪相同相位点，群速度描述窄带波包或能量主体",
          "两者在任何介质中都必须相等",
          "群速度只适用于P波，相速度只适用于S波",
        ],
        answer: 1,
        explanation:
          "相速度对应单频成分的等相位点；群速度描述波包包络或能量主体。频散时二者一般不同。",
      },
      {
        kind: "choice",
        prompt: "同一地区，短周期面波通常比长周期面波更敏感于什么？",
        options: [
          "更深的核心结构",
          "更浅的地下结构",
          "完全相同的固定深度",
          "与周期和结构都无关",
        ],
        answer: 1,
        explanation:
          "短周期对应短波长，敏感区通常较浅；长周期可感知更深。但实际深度仍由敏感核、模态和结构决定。",
      },
      {
        kind: "recall",
        prompt: "解释层状地球上面波频散的原因，并补充“体波不频散”的适用条件。",
        reference:
          "不同频率对应不同波长，相位与振幅在不同深度取样，浅深结构贡献随频率变化，界面还形成不同模态，因此相速度通常频率依赖。体波不频散只适用于均匀、无损、各向同性的基本弹性模型；实际地球可有非弹性频散、散射和导波效应。",
        keywords: ["波长/频率", "取样深度", "不同模态", "理想模型限定"],
      },
    ],
  },
  {
    id: "fourier_bandpass",
    module: "signals",
    label: "傅里叶与带通滤波",
    memory:
      "傅里叶变换把记录分解为频率成分；带通滤波在频域保留目标频带，再逆变换回时间域。",
    questions: [
      {
        kind: "choice",
        prompt: "带通滤波在频域中的基本操作顺序是什么？",
        options: [
          "频谱 → 只保留目标频带并压制其他频段 → 逆变换",
          "只用最大值 → 删除时间轴 → 再求导",
          "把地震波转为面波 → 改变震源 → 逆变换",
          "无需傅里叶变换，任何滤波器都只在时间域定义",
        ],
        answer: 0,
        explanation:
          "带通滤波在频域用响应乘频谱，通带保留、阻带削弱或近似置零，再逆变换回时间域。",
      },
      {
        kind: "choice",
        prompt: "零相位滤波与因果滤波的典型取舍是什么？",
        options: [
          "零相位不会相移但通常非因果；因果滤波可用于实时但可能产生延迟",
          "零相位只能实时处理，因果滤波必然无相移",
          "两者都完全不会改变波形",
          "因果滤波不需要脉冲响应",
        ],
        answer: 0,
        explanation:
          "零相位响应通常需要前后时刻信息，因此非因果；因果滤波能用过去和现在数据实时实现，但会带来相位与延迟。",
      },
      {
        kind: "recall",
        prompt: "说明带通滤波的物理意义、频域实现逻辑，以及为什么截止过陡可能产生振铃。",
        reference:
          "它保留目标频带的相干信号并压制带外漂移或噪声。做法是把时间记录变到频域、乘滤波器响应、逆变换。理想或过陡截止在时间域对应扩展的脉冲响应，会造成振铃；实际使用平滑过渡带。",
        keywords: ["频域相乘", "通带/阻带", "逆变换", "振铃/脉冲响应"],
      },
    ],
  },
  {
    id: "cross_correlation",
    module: "signals",
    label: "互相关与格林函数",
    memory:
      "互相关用不同时移比较两信号；充分混合的各向同性噪声互相关可近似恢复台站间的经验格林函数。",
    questions: [
      {
        kind: "choice",
        prompt: "在两个台站记录的互相关结果中，一个显著峰值通常代表什么？",
        options: [
          "该时移下两信号最相似，常对应传播时间差",
          "该频率下功率一定为零",
          "两个台站必定位于同一地点",
          "震源深度一定等于该峰值",
        ],
        answer: 0,
        explanation:
          "互相关系数随延迟变化，峰值表示在该时移下相似度最高，可用于提取相对走时。",
      },
      {
        kind: "choice",
        prompt: "用两台站背景噪声互相关近似恢复经验格林函数时，哪一种条件最关键？",
        options: [
          "只有一个极短脉冲噪声源",
          "噪声场经长时间平均后近似平稳、混合且各向同性",
          "两站仪器绝对一致但时间完全不同步",
          "只保留最大值，不需要连续记录",
        ],
        answer: 1,
        explanation:
          "弥散、各向同性且平稳的噪声场在长时间互相关和叠加后，其相关函数可近似为台站间格林函数。",
      },
      {
        kind: "recall",
        prompt: "解释互相关在背景噪声层析成像中的作用，并说出三个会破坏格林函数检索的实际情况。",
        reference:
          "长时间互相关与叠加后，可近似恢复台站间格林函数，再测面波群走时、相走时或频散。实际要处理仪器响应、分量、时间同步、方向性噪声、季节变化和谱均衡问题。",
        keywords: ["时移/相似性", "长时间叠加", "经验格林函数", "方向性/仪器/同步"],
      },
    ],
  },
  {
    id: "stretching_method",
    module: "signals",
    label: "拉伸法",
    memory:
      "尾波越晚，累计走时越长，微小速度变化越明显；拉伸法寻找让参考与当前尾波最相似的时间伸缩因子。",
    questions: [
      {
        kind: "choice",
        prompt: "为什么拉伸法常利用较晚的尾波来监测微小速度变化？",
        options: [
          "晚尾波累计走时更长，微小相对波速变化会产生更大的时间移动",
          "晚尾波完全不会被散射影响",
          "晚尾波一定来自最深的地核",
          "晚尾波不需要时间同步",
        ],
        answer: 0,
        explanation:
          "时间变化近似随累计走时增长，所以晚尾波对 dv/v 更敏感；但它也更容易退相关并受到噪声源变化影响。",
      },
      {
        kind: "choice",
        prompt: "拉伸法中，伸缩因子与相对速度变化的关系，哪项最准确？",
        options: [
          "相对变化只由伸缩因子的大小近似给出，正负号还需明确程序拉伸的是哪份波形",
          "伸缩因子永远等于绝对速度，不需要参考波形",
          "只要相关下降，速度一定变小",
          "尾波越晚，时间移动越小",
        ],
        answer: 0,
        explanation:
          "通常 |Δt/t| ≈ |Δv/v|；符号会随“拉伸当前记录还是参考记录”的约定而改变，必须统一。",
      },
      {
        kind: "recall",
        prompt: "按顺序说明拉伸法的测量流程，并指出至少两个限制或干扰。",
        reference:
          "选取参考与当前尾波窗，对当前波形试不同伸缩因子；逐个与参考波形互相关，取相关最大处的伸缩量，再换算 dv/v。限制包括全局伸缩假设、空间非均匀性、晚尾波退相关、噪声源变化和季节方向性等。",
        keywords: ["参考/当前窗", "试伸缩", "相关最大化", "退相关/非均匀性"],
      },
    ],
  },
  {
    id: "station_scale",
    module: "signals",
    label: "单台、双台与深度",
    memory:
      "单台偏局部，双台给路径或区域平均；深度由周期、波型、模态和敏感核共同决定，不由台站数量固定。",
    questions: [
      {
        kind: "choice",
        prompt: "关于单台法和双台法的典型空间含义，哪项正确？",
        options: [
          "单台常约束台站附近；双台主要给出两站间及有限区域内的平均",
          "单台一定代表全球平均，双台只测台站正下方一个点",
          "两者都没有空间范围",
          "双台模式一定只测浅部",
        ],
        answer: 0,
        explanation:
          "单台自相关常反映局部介质；双台互相关对应台站间格林函数及路径附近有限敏感区。",
      },
      {
        kind: "choice",
        prompt: "以下哪一项最决定噪声速度变化测量的有效深度？",
        options: [
          "台站名称",
          "周期/波长、波型与模态，以及敏感核覆盖",
          "波形文件大小",
          "是否采用双台法的固定规则",
        ],
        answer: 1,
        explanation:
          "长周期通常更深、短周期通常更浅，但还要看面波类型、模态、速度和密度结构以及敏感核。",
      },
      {
        kind: "recall",
        prompt: "为什么单台或双台测到的是有效 dv/v？请区分两类可能原因：真实介质变化与表观变化。",
        reference:
          "有效值是空间和深度敏感核的加权平均，所以不是某一点真实速度。真实因素包括应力、裂缝、流体、孔隙压力、温度、损伤等；表观因素包括时钟、仪器、噪声源季节性和方向性、滤波与尾波窗选择。",
        keywords: ["敏感核加权", "应力/流体/损伤", "噪声源/时钟", "有效平均"],
      },
    ],
  },
  {
    id: "tomography_matrix",
    module: "inverse",
    label: "层析与敏感度矩阵",
    memory:
      "层析成像是用敏感度矩阵联系观测与模型参数的反演：每一行是观测，每一列是模型参数。",
    questions: [
      {
        kind: "choice",
        prompt: "在线性化层析反演的敏感度矩阵中，行和列通常分别代表什么？",
        options: [
          "观测和模型参数",
          "频率和震级",
          "台站编号和地震日期",
          "P波和S波各一行，没有模型列",
        ],
        answer: 0,
        explanation:
          "矩阵把模型变化映射为数据变化：行对应走时、频散等观测，列对应网格或节点上的速度等参数。",
      },
      {
        kind: "choice",
        prompt: "射线走时层析中，矩阵元素常可怎样直观理解？",
        options: [
          "射线在该网格内经过长度或相应敏感度",
          "该网格的真实温度",
          "地震仪的序列号",
          "射线经过时产生的噪声频率",
        ],
        answer: 0,
        explanation:
          "在近似射线路径下，慢度扰动对走时的贡献与路径在对应网格内的长度有关；更一般的有限频率成像使用敏感核。",
      },
      {
        kind: "recall",
        prompt: "按步骤复述地震层析成像的完整流程，从原始观测一直说到最终解释。",
        reference:
          "取得观测并提取可靠走时或频散数据；离散地下模型参数；建立敏感度矩阵；拟合数据并加入平滑、阻尼等正则化；求更新、检查残差并迭代；做分辨率测试；最后解释具有有限分辨率的模型。",
        keywords: ["数据与模型", "敏感度矩阵", "正则化迭代", "分辨率测试"],
      },
    ],
  },
  {
    id: "smoothing",
    module: "inverse",
    label: "平滑与阻尼",
    memory:
      "平滑和阻尼用于稳定不适定反演；它们抑制噪声和振荡，也会抹宽结构并低估异常。",
    questions: [
      {
        kind: "choice",
        prompt: "为什么层析反演通常加入平滑或阻尼约束？",
        options: [
          "路径覆盖不均、数据有误差且反演不适定，无约束时容易放大噪声",
          "为了让模型变成唯一真实地球",
          "为了让所有网格速度相等",
          "因为敏感度矩阵从不含噪声",
        ],
        answer: 0,
        explanation:
          "正则化稳定反演并减少无物理依据的振荡，但也引入模型偏差。",
      },
      {
        kind: "choice",
        prompt: "平滑约束最可能带来的物理代价是什么？",
        options: [
          "薄层、锐利边界和小尺度异常被抹宽或低估",
          "所有台站自动增多",
          "观测数据变成无损理论值",
          "成像的分辨率必然无限提高",
        ],
        answer: 0,
        explanation:
          "平滑抑制网格间振荡，同时让边界变模糊、异常振幅降低，并可能产生拖尾或位置偏移。",
      },
      {
        kind: "recall",
        prompt: "解释反演的非唯一性，以及平滑和阻尼分别试图控制什么问题。",
        reference:
          "有限路径和噪声造成多个模型都能拟合数据，即为非唯一性。平滑限制相邻参数差异，抑制高频振荡；阻尼限制更新总体幅度，防止噪声被过度放大。两者提高稳定性但降低或偏移可恢复结构。",
        keywords: ["多模型拟合", "平滑=邻域差异", "阻尼=更新幅度", "稳定与偏差"],
      },
    ],
  },
  {
    id: "resolution_test",
    module: "inverse",
    label: "分辨率测试",
    memory:
      "棋盘测试用已知模型检验反演能恢复什么；它能说明分辨能力和偏差，却不能证明真实模型就是结果。",
    questions: [
      {
        kind: "choice",
        prompt: "棋盘测试的基本做法是什么？",
        options: [
          "设置交替正负异常的已知模型，用相同观测系统正演，再用相同正则化反演并比较",
          "将真实观测随机改写后直接当成真实地球",
          "只计算理论走时，不做反演",
          "把平滑约束全部删除后看数值是否唯一",
        ],
        answer: 0,
        explanation:
          "分辨率测试用已知合成模型模拟完整反演流程，通过恢复形状、振幅和伪影评价分辨能力。",
      },
      {
        kind: "choice",
        prompt: "棋盘测试恢复得很好，能推出什么结论？",
        options: [
          "在该观测几何、频带和正则化下，这种尺度的异常能够较好恢复",
          "反演模型一定等于真实地球",
          "未来所有噪声都消失",
          "成像不再需要敏感核",
        ],
        answer: 0,
        explanation:
          "测试只覆盖所设模型和参数条件，不能穷尽真实复杂性，也不能排除迁移误差和未建模噪声。",
      },
      {
        kind: "recall",
        prompt: "分别说明平滑偏差、观测系统分辨率和“真实 Earth 不可直接看见”之间的关系。",
        reference:
          "路径几何与频带决定能恢复的尺度，正则化再用平滑换取稳定，从而产生抹宽、振幅低估和拖尾。棋盘测试帮助我们认识这种有效分辨率，但结果始终是拟合有限数据的估计模型，不是逐点真实地球。",
        keywords: ["路径与频带", "平滑偏差", "合成恢复", "估计而非真实"],
      },
    ],
  },
];

const CONCEPT_BY_ID = new Map(CONCEPTS.map((concept) => [concept.id, concept]));
const MODULE_BY_ID = new Map(MODULES.map((module) => [module.id, module]));

const LESSONS = {
  wave_equation: {
    chain: ["位移随空间变化", "产生应变", "产生弹性应力", "应力差形成净力", "与惯性组成波动方程"],
    terms: ["wave equation", "strain", "stress", "inertia"],
    pitfall: "波速不是只看弹性模量，也不是密度越大波越快；它由刚度和惯性的相对大小决定。",
    example: "把相邻介质想成许多弹簧和小球：弹簧提供恢复力，小球提供惯性。",
  },
  wave_speed: {
    chain: ["弹性模量决定恢复能力", "密度决定惯性", "比较刚度与惯性", "得到P波或S波速度"],
    terms: ["bulk modulus", "shear modulus", "compressional wave", "shear wave"],
    pitfall: "P波也包含剪切恢复，并非“纯压缩”；理想流体没有剪切恢复，所以不能传播S波。",
    example: "同一介质中改变剪切模量，主要改变S波速度；改变密度会同时影响惯性。",
  },
  ray_theory: {
    chain: ["波动方程", "取高频短波长极限", "跟踪波前面法向", "得到射线路径和走时"],
    terms: ["ray theory", "high-frequency approximation", "travel time", "geometrical spreading"],
    pitfall: "射线擅长走时和路径，但基本射线理论本身不能单独确定完整振幅。",
    example: "波长比地层结构小很多时，可以画射线；波长远大于或接近结构时，要保留衍射等波场效应。",
  },
  total_reflection: {
    chain: ["波从高速介质射向低速介质", "折射角先达到90度", "超过临界角", "该波型不能继续透射", "形成全反射或首波"],
    terms: ["total internal reflection", "critical angle", "head wave", "converted wave"],
    pitfall: "固体界面可能有P/S转换；全反射不能理解成界面附近完全无扰动。",
    example: "临界折射波或首波可用于约束高速层速度。",
  },
  reflection_coefficient: {
    chain: ["入射波到达界面", "两侧要求不同的波阻抗", "产生反射与透射", "组合各波型以满足边界条件"],
    terms: ["reflection coefficient", "acoustic impedance", "incidence angle", "polarization"],
    pitfall: "反射不是只看速度差，也不是只看密度差；入射角、波型、偏振和转换都会改变结果。",
    example: "最简单的正入射标量情形可以用两侧阻抗差理解；固体斜入射必须回到完整弹性边界。",
  },
  amplitude_energy: {
    chain: ["震源决定初始扰动", "传播中发生扩散和界面作用", "衰减与散射继续削弱", "场地和仪器改变观测", "形成最终振幅"],
    terms: ["radiation pattern", "geometrical spreading", "anelastic attenuation", "energy flux"],
    pitfall: "能量守恒约束的是所有反射、透射和转换波的能流之和，不是振幅直接相加。",
    example: "同一地震在不同台站振幅不同，可能来自距离、辐射方向、场地放大和仪器响应。",
  },
  surface_basics: {
    chain: ["自由面和分层结构", "体波反复反射转换", "满足边界条件", "形成深度衰减的表面导波"],
    terms: ["body wave", "surface wave", "Rayleigh wave", "Love wave"],
    pitfall: "面波不是只有地表在动；它沿表面方向传播，但在地下一定深度内仍振动。",
    example: "瑞利波有竖直椭圆偏振；勒夫波是水平横向的SH运动。",
  },
  surface_formation: {
    chain: ["体波到达自由面和界面", "发生反射与透射", "部分波型相互转换", "多次反射相干叠加", "形成表面导波"],
    terms: ["free surface", "guided wave", "P-SV coupling", "mode conversion"],
    pitfall: "面波不是独立震源凭空产生，也不是随便几种波简单相加；必须满足所有边界条件。",
    example: "瑞利波体现P-SV耦合；勒夫波需要把SH能量约束住的速度分层。",
  },
  dispersion: {
    chain: ["周期决定波长", "不同波长在不同深度占主导", "不同深度结构贡献不同", "相速度随频率改变", "出现频散"],
    terms: ["dispersion", "phase velocity", "group velocity", "sensitivity kernel"],
    pitfall: "频散是速度随频率改变；“弥散波场”是波场被打乱混合，两者不是一回事。",
    example: "短周期面波通常主要看浅部，长周期通常能把权重送到更深。",
  },
  fourier_bandpass: {
    chain: ["时间记录", "傅里叶变换到频域", "乘带通滤波器", "保留通带并削弱阻带", "逆变换回时间域"],
    terms: ["Fourier transform", "band-pass filter", "zero-phase filtering", "impulse response"],
    pitfall: "零相位滤波没有相移，但通常非因果；因果滤波可实时，却可能延迟和改变相位。",
    example: "面波背景噪声通常先保留目标周期频带，避免漂移和高频噪声进入互相关。",
  },
  cross_correlation: {
    chain: ["两段连续记录", "对其中一段逐时移", "每个时移比较相似度", "找到相关峰", "读取相对延迟"],
    terms: ["cross-correlation", "time lag", "ambient noise", "empirical Green's function"],
    pitfall: "互相关不是台站A真的向B发射一束波；它是在统计上构造虚拟震源。",
    example: "两站长时间互相关并叠加，若噪声充分弥散且各向同性，可近似恢复经验格林函数。",
  },
  stretching_method: {
    chain: ["固定参考尾波", "选取当前尾波", "逐个试伸缩量", "每次计算互相关系数", "选最高分伸缩量", "换算有效速度变化"],
    terms: ["coda wave interferometry", "stretching method", "decorrelation", "relative velocity change"],
    pitfall: "互相关系数最高只表示“尝试中相对最相似”；如果最高分仍很低，结果不可靠。",
    example: "晚尾波累计走时长，对微小速度变化更敏感，但也更容易退相关。",
  },
  station_scale: {
    chain: ["单台记录提供局部约束", "或两站互相关提供路径约束", "按周期和波型形成敏感核", "加权得到有效变化"],
    terms: ["single-station method", "two-station method", "sensitivity kernel", "apparent velocity change"],
    pitfall: "单台不一定只测浅部，双台也不一定只测深部；深度由周期、模态和敏感核决定。",
    example: "同一个 dv/v 可能来自浅层大范围小变化，也可能来自深层局部大变化。",
  },
  tomography_matrix: {
    chain: ["拾取走时或频散", "离散地下模型", "建立敏感度矩阵", "拟合数据并迭代", "得到估计模型"],
    terms: ["tomography", "inverse problem", "model parameter", "sensitivity matrix"],
    pitfall: "矩阵元素不是地下参数本身，而是“某个模型变化会影响多少观测”的连接权重。",
    example: "射线走时层析的一行是一条观测，一列是一个网格的速度或慢度参数。",
  },
  smoothing: {
    chain: ["路径覆盖不均", "噪声造成数据误差", "无约束反演会放大振荡", "加入平滑或阻尼", "用偏差换取稳定"],
    terms: ["ill-posed", "regularization", "smoothing", "damping"],
    pitfall: "平滑后的模型不等于地球本来就很平滑；平滑会抹宽异常、降低振幅。",
    example: "平滑限制相邻网格差异，阻尼限制模型更新总体幅度。",
  },
  resolution_test: {
    chain: ["设计已知合成模型", "用真实观测几何正演", "按相同流程反演", "比较恢复与设计", "判断分辨尺度与偏差"],
    terms: ["resolution test", "checkerboard test", "estimated model", "non-uniqueness"],
    pitfall: "棋盘恢复很好只能证明在测试条件下能恢复该尺度，不能证明真实地下模型就是结果。",
    example: "恢复出的异常如果被拉长或振幅降低，就提示当前路径和正则化只能给模糊估计。",
  },
};

const CONFUSION_NOTES = {
  wave_equation: "区分“位移本身”和“位移随空间变化形成的应变”，后者才直接决定弹性势能。",
  wave_speed: "区分弹性模量、密度、波速和声阻抗：波速看模量与密度之比，声阻抗是密度乘波速。",
  ray_theory: "区分波前面与射线：波前面记录相同相位，射线方向垂直于波前面。",
  total_reflection: "区分反射、透射和折射：反射留在原介质，透射穿过界面，折射强调方向或速度改变。",
  reflection_coefficient: "区分波速、密度、声阻抗和反射系数：前者描述介质或两侧组合，后者描述界面对振幅的分配。",
  amplitude_energy: "区分振幅与能量：固定介质和频率时能流通常随振幅平方变化，但界面处守恒的是能流总和。",
  surface_basics: "区分波前面方向与质点偏振：面波波前面可竖直，但勒夫波质点仍是水平横向运动。",
  surface_formation: "区分体波、面波和模态：波型是P/S等类别，面波模态是同一种导波的不同垂向形态。",
  dispersion: "区分频散与弥散：频散是速度随频率变化，弥散波场是随机波场经过充分混合。",
  fourier_bandpass: "区分傅里叶变换与滤波：前者做频率分解，后者在频域选择要保留或削弱的频带。",
  cross_correlation: "区分互相关记录与真实记录：经验格林函数是虚拟震源的近似响应，不是某个真实地震。",
  stretching_method: "区分时间移动与速度变化：拉伸找到的是相对时间伸缩，再按约定换算 dv/v。",
  station_scale: "区分台站数量与采样深度：深度来自周期、波型、模态和敏感核，不由单台或双台名称直接决定。",
  tomography_matrix: "区分模型参数与敏感度：一个是待求地下参数，一个是参数变化对观测的影响权重。",
  smoothing: "区分平滑与分辨率测试：平滑是为了得到稳定反演的约束，分辨率测试用于检验能恢复什么。",
  resolution_test: "区分数据拟合好坏与模型真实：多个模型可以拟合同样好的数据，分辨率测试也不能证明真实 Earth。",
};

const CHAIN_CHALLENGE_IDS = [
  "wave_equation",
  "surface_formation",
  "fourier_bandpass",
  "cross_correlation",
  "stretching_method",
  "tomography_matrix",
];

const VISUAL_CHALLENGES = [
  {
    id: "guided_mode_nodes",
    prompt: "下面三个深度振型中，哪一个是带有一个内部节点的一阶高阶模态？",
    art: `
      <svg class="challenge-art" viewBox="0 0 430 118" role="img" aria-label="三个深度振幅示意">
        <g transform="translate(8 8)">
          <text x="0" y="12">A</text>
          <rect x="24" y="0" width="105" height="18" rx="4" fill="var(--teal-pale)"/>
          <rect x="24" y="24" width="88" height="14" rx="4" fill="var(--teal-pale)"/>
          <rect x="24" y="44" width="60" height="12" rx="4" fill="var(--teal-pale)"/>
        </g>
        <g transform="translate(154 8)">
          <text x="0" y="12">B</text>
          <rect x="24" y="0" width="105" height="18" rx="4" fill="var(--blue)"/>
          <rect x="24" y="24" width="16" height="14" rx="4" fill="var(--blue)"/>
          <rect x="68" y="24" width="61" height="14" rx="4" fill="var(--orange)"/>
          <rect x="24" y="44" width="75" height="12" rx="4" fill="var(--orange)"/>
        </g>
        <g transform="translate(300 8)">
          <text x="0" y="12">C</text>
          <rect x="24" y="0" width="105" height="18" rx="4" fill="var(--blue)"/>
          <rect x="24" y="24" width="55" height="14" rx="4" fill="var(--orange)"/>
          <rect x="24" y="44" width="58" height="12" rx="4" fill="var(--blue)"/>
        </g>
      </svg>
    `,
    options: ["A", "B", "C"],
    answer: 1,
    explanation: "B在层内出现一次正负方向改变，因此有一个内部节点；A最平滑，C有两个节点。",
  },
  {
    id: "correlation_peak",
    prompt: "互相关曲线在正时间轴出现明显峰值，最合适的解释是什么？",
    art: `
      <svg class="challenge-art" viewBox="0 0 430 150" role="img" aria-label="互相关曲线在正负时间轴各有一个峰">
        <line class="axis-line" x1="25" y1="105" x2="405" y2="105"/>
        <line class="axis-guide" x1="215" y1="22" x2="215" y2="112"/>
        <path class="curve teal-curve" d="M42 101 C80 96 105 35 138 36 C163 38 178 100 215 103 C246 100 263 35 295 35 C327 36 350 98 397 101"/>
        <text x="123" y="137">-10 s</text><text x="204" y="137">0</text><text x="285" y="137">+10 s</text>
      </svg>
    `,
    options: [
      "两段波形在约10秒的相对时移下最相似",
      "10秒以后地下速度一定增大",
      "10秒处的振幅最大",
    ],
    answer: 0,
    explanation: "互相关峰表示该时间错位下两段波形最相似，不能直接当成地下真实速度变化。",
  },
  {
    id: "stretch_peak",
    prompt: "图中互相关系数在哪个伸缩因子附近达到最高？",
    art: `
      <svg class="challenge-art" viewBox="0 0 430 150" role="img" aria-label="伸缩因子与互相关系数曲线">
        <line class="axis-line" x1="35" y1="110" x2="402" y2="110"/>
        <line class="axis-guide" x1="215" y1="24" x2="215" y2="116"/>
        <path class="curve orange-curve" d="M45 106 C105 102 127 46 185 43 C208 42 217 63 236 47 C256 30 265 95 360 108"/>
        <circle class="point-orange" cx="215" cy="55" r="5"/>
        <text x="122" y="139">0.998</text><text x="201" y="139">0.999</text><text x="282" y="139">1.000</text>
      </svg>
    `,
    options: ["在0.998附近", "在0.999附近", "在1.000附近"],
    answer: 1,
    explanation: "峰值在0.999附近，说明把当前波形稍作压缩后与参考波形最相似。",
  },
];

const ERROR_TYPES = [
  ["unseen", "完全没见过"],
  ["term", "忘了关键术语"],
  ["confused", "混淆了相近概念"],
  ["condition", "漏掉适用条件"],
  ["recall", "认得出但不会主动说"],
  ["application", "会解释但不会应用"],
];

const INITIAL_ROUND = [
  "wave_equation",
  "ray_theory",
  "surface_basics",
  "dispersion",
  "fourier_bandpass",
  "cross_correlation",
  "tomography_matrix",
  "resolution_test",
];

const REMAINING_ORDER = [
  "wave_speed",
  "total_reflection",
  "reflection_coefficient",
  "amplitude_energy",
  "surface_formation",
  "stretching_method",
  "station_scale",
  "smoothing",
];

const CURRICULUM_ORDER = [...INITIAL_ROUND, ...REMAINING_ORDER];
const MASTERY_INTERVALS = [1, 1, 2, 3, 5];

const app = document.getElementById("app");
const toast = document.getElementById("toast");

let state = loadState();
let lastSummary = null;
let toastTimer = null;
let openLessonId = null;
let activeOrderChallenge = null;
let orderSelection = [];
let orderResult = null;
const visualAnswers = {};
let cloudUser = null;
let cloudStatus = "loading";
let cloudStatusDetail = "";
let cloudSaveTimer = null;
let cloudRetryTimer = null;
let cloudRetryAttempt = 0;
let cloudRevision = 0;
let cloudSaveInFlight = false;
let cloudSaveQueued = false;
let cloudSubscriptionCleanup = null;
let cloudPullTimer = null;
let suppressCloudSave = false;
let authView = {
  mode: "login",
  busy: false,
  message: "",
  messageTone: "neutral",
};

function freshState() {
  return {
    version: 3,
    totalRounds: 0,
    mixedRounds: 0,
    chapterRounds: Object.fromEntries(
      MODULES.map((module) => [module.id, 0]),
    ),
    preferredMode: "mixed",
    totalAnswers: 0,
    totalScore: 0,
    streak: 0,
    bestStreak: 0,
    concepts: Object.fromEntries(
      CONCEPTS.map((concept) => [
        concept.id,
        {
          mastery: 0,
          seen: 0,
          dueRound: 1,
          dueAt: new Date().toISOString(),
          lastRound: 0,
          lastResult: null,
          variantCursor: 0,
          lastMasteryDate: null,
          errorCounts: {},
        },
      ]),
    ),
    history: [],
    activeSession: null,
    pausedSessions: {},
  };
}

function loadState() {
  const fresh = freshState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw);
    const merged = {
      ...fresh,
      ...saved,
      mixedRounds: Number.isInteger(saved.mixedRounds)
        ? saved.mixedRounds
        : Number.isInteger(saved.totalRounds)
          ? saved.totalRounds
          : 0,
      chapterRounds: {
        ...fresh.chapterRounds,
        ...(saved.chapterRounds || {}),
      },
      preferredMode: ["chapter", "workshop"].includes(saved.preferredMode)
        ? saved.preferredMode
        : "mixed",
      concepts: {
        ...Object.fromEntries(
          CONCEPTS.map((concept) => {
            const base = fresh.concepts[concept.id];
            const old = saved.concepts?.[concept.id] || {};
            return [
              concept.id,
              {
                ...base,
                ...old,
                variantCursor: Number.isInteger(old.variantCursor)
                  ? old.variantCursor
                  : Number.isInteger(old.seen)
                    ? old.seen
                    : 0,
              },
            ];
          }),
        ),
      },
      history: Array.isArray(saved.history) ? saved.history : [],
      pausedSessions:
        saved.pausedSessions && typeof saved.pausedSessions === "object"
          ? saved.pausedSessions
          : {},
    };
    merged.activeSession = normalizeSession(merged.activeSession);
    const pausedSessions = {};
    Object.entries(merged.pausedSessions).forEach(([key, stored]) => {
      const normalized = normalizeSession(stored);
      if (normalized) pausedSessions[key] = normalized;
    });
    merged.pausedSessions = pausedSessions;
    if (
      merged.activeSession &&
      merged.pausedSessions[sessionKey(merged.activeSession)]
    ) {
      delete merged.pausedSessions[sessionKey(merged.activeSession)];
    }
    return merged;
  } catch (error) {
    console.warn("无法读取练习进度，已使用初始状态。", error);
    return fresh;
  }
}

function isValidSession(session) {
  if (!session || !Array.isArray(session.items)) return false;
  if (!Number.isInteger(session.roundNumber)) return false;
  return session.items.every(
    (item) =>
      CONCEPT_BY_ID.has(item.conceptId) &&
      Number.isInteger(item.variant) &&
      item.variant >= 0 &&
      item.variant < CONCEPT_BY_ID.get(item.conceptId).questions.length,
  );
}

function normalizeSession(session) {
  if (!isValidSession(session)) return null;
  session.mode = session.mode === "chapter" ? "chapter" : "mixed";
  if (
    session.mode === "chapter" &&
    !MODULE_BY_ID.has(session.chapterId)
  ) {
    session.mode = "mixed";
    session.chapterId = null;
  }
  session.scheduleRound = Number.isInteger(session.scheduleRound)
    ? session.scheduleRound
    : session.roundNumber;
  session.shownLearnCards = Array.isArray(session.shownLearnCards)
    ? session.shownLearnCards
    : [];
  session.hintLevel = Number.isInteger(session.hintLevel)
    ? session.hintLevel
    : 0;
  const recallDraft = Array.isArray(session.recallDraft)
    ? session.recallDraft
    : [];
  session.recallDraft = Array.from(
    { length: 4 },
    (_, index) => recallDraft[index] || "",
  );
  session.answers = Array.isArray(session.answers)
    ? session.answers
    : Array(session.items.length).fill(null);
  session.currentIndex = Number.isInteger(session.currentIndex)
    ? Math.max(0, Math.min(session.items.length - 1, session.currentIndex))
    : 0;
  session.recallRevealed = Boolean(session.recallRevealed);
  return session;
}

function sessionKey(session) {
  return session.mode === "chapter"
    ? `chapter:${session.chapterId}`
    : "mixed";
}

function chapterNumber(chapterId) {
  return MODULES.findIndex((module) => module.id === chapterId) + 1;
}

function chapterName(chapterId) {
  return MODULE_BY_ID.get(chapterId)?.name || "本章";
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("无法保存练习进度。", error);
  }
  if (!suppressCloudSave) scheduleCloudSave();
}

function cloudStatusLabel(status) {
  const labels = {
    loading: "正在读取账号",
    saving: "正在同步",
    saved: "云端已同步",
    offline: "仅保存在本机",
    error: "云同步失败",
  };
  return labels[status] || "账号进度";
}

function setCloudStatus(status, detail = "") {
  cloudStatus = status;
  cloudStatusDetail = detail;
  document.querySelectorAll("[data-sync-status]").forEach((element) => {
    element.dataset.status = status;
    element.textContent = cloudStatusLabel(status);
    element.title = detail || cloudStatusLabel(status);
  });
}

function scheduleCloudSave() {
  if (
    suppressCloudSave ||
    !cloudUser ||
    !window.SeismicCloud ||
    typeof window.SeismicCloud.saveProgress !== "function"
  ) {
    return;
  }
  window.clearTimeout(cloudSaveTimer);
  window.clearTimeout(cloudRetryTimer);
  cloudRetryAttempt = 0;
  if (navigator.onLine === false) {
    setCloudStatus("offline", "当前没有网络，进度会保留在本机，联网后继续保存。");
    return;
  }
  setCloudStatus("saving", "本机已保存，正在同步到账号。");
  cloudSaveTimer = window.setTimeout(flushCloudSave, 850);
}

async function flushCloudSave() {
  window.clearTimeout(cloudSaveTimer);
  if (!cloudUser || !window.SeismicCloud) return false;
  if (navigator.onLine === false) {
    setCloudStatus("offline", "当前没有网络，进度会保留在本机，联网后继续保存。");
    return false;
  }
  if (cloudSaveInFlight) {
    cloudSaveQueued = true;
    return false;
  }
  cloudSaveInFlight = true;
  let refreshAfterConflict = false;
  try {
    for (let conflictAttempt = 0; conflictAttempt < 4; conflictAttempt += 1) {
      const snapshot = JSON.parse(JSON.stringify(state));
      const { data, error } = await window.SeismicCloud.saveProgress(
        snapshot,
        cloudRevision,
      );
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) throw new Error("云端没有返回保存结果。");

      if (row.conflict) {
        const merged = mergeStates(state, row.state);
        merged.ownerId = cloudUser.id;
        cloudRevision = Number(row.revision || 0);
        suppressCloudSave = true;
        state = merged;
        saveState();
        suppressCloudSave = false;
        refreshAfterConflict = true;
        setCloudStatus(
          "saving",
          "检测到另一台设备的更新，正在合并两端进度。",
        );
        if (!row.state) continue;
        continue;
      }

      cloudRevision = Number(row.revision || cloudRevision);
      cloudRetryAttempt = 0;
      setCloudStatus("saved", `已于 ${new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })} 保存到账号。`);
      if (refreshAfterConflict && app.querySelector(".home-view")) {
        renderHome();
      }
      return true;
    }
    setCloudStatus(
      "saving",
      "多台设备正在同时更新，稍后会自动继续合并。",
    );
    cloudRetryTimer = window.setTimeout(flushCloudSave, 1200);
    return false;
  } catch (error) {
    console.error("Cloud save failed:", error);
    if (navigator.onLine !== false && cloudRetryAttempt < 3) {
      cloudRetryAttempt += 1;
      setCloudStatus(
        "saving",
        `网络暂时不稳定，正在自动重试（${cloudRetryAttempt}/3）。`,
      );
      window.clearTimeout(cloudRetryTimer);
      cloudRetryTimer = window.setTimeout(
        flushCloudSave,
        1800 * cloudRetryAttempt,
      );
      return false;
    }
    setCloudStatus("error", "自动重试三次仍未成功；进度已安全保存在本机，可点击状态手动重试。");
    return false;
  } finally {
    cloudSaveInFlight = false;
    if (cloudSaveQueued) {
      cloudSaveQueued = false;
      scheduleCloudSave();
    }
  }
}

async function retryCloudSync() {
  if (!cloudUser) return;
  window.clearTimeout(cloudSaveTimer);
  window.clearTimeout(cloudRetryTimer);
  cloudRetryAttempt = 0;
  setCloudStatus("saving", "正在手动重试云端同步。");
  await flushCloudSave();
}

function hasMeaningfulProgress(candidate) {
  if (!candidate) return false;
  return Boolean(
    candidate.totalAnswers > 0 ||
      candidate.history?.length ||
      Object.keys(candidate.pausedSessions || {}).length ||
      candidate.activeSession ||
      Object.values(candidate.concepts || {}).some(
        (progress) => progress.seen > 0,
      ),
  );
}

function mergeStates(localState, remoteState) {
  if (!remoteState) return JSON.parse(JSON.stringify(localState));
  if (!localState) return JSON.parse(JSON.stringify(remoteState));
  const result = freshState();
  result.totalRounds = Math.max(
    localState.totalRounds || 0,
    remoteState.totalRounds || 0,
  );
  result.mixedRounds = Math.max(
    localState.mixedRounds || 0,
    remoteState.mixedRounds || 0,
  );
  result.chapterRounds = Object.fromEntries(
    MODULES.map((module) => [
      module.id,
      Math.max(
        localState.chapterRounds?.[module.id] || 0,
        remoteState.chapterRounds?.[module.id] || 0,
      ),
    ]),
  );
  result.totalAnswers = Math.max(
    localState.totalAnswers || 0,
    remoteState.totalAnswers || 0,
  );
  result.totalScore = Math.max(
    localState.totalScore || 0,
    remoteState.totalScore || 0,
  );
  result.bestStreak = Math.max(
    localState.bestStreak || 0,
    remoteState.bestStreak || 0,
  );
  result.preferredMode =
    localState.preferredMode || remoteState.preferredMode || "mixed";

  CONCEPTS.forEach((concept) => {
    const localProgress =
      localState.concepts?.[concept.id] || result.concepts[concept.id];
    const remoteProgress =
      remoteState.concepts?.[concept.id] || result.concepts[concept.id];
    const newer =
      (remoteProgress.lastRound || 0) > (localProgress.lastRound || 0)
        ? remoteProgress
        : localProgress;
    const errorCounts = {};
    new Set([
      ...Object.keys(localProgress.errorCounts || {}),
      ...Object.keys(remoteProgress.errorCounts || {}),
    ]).forEach((key) => {
      errorCounts[key] = Math.max(
        localProgress.errorCounts?.[key] || 0,
        remoteProgress.errorCounts?.[key] || 0,
      );
    });
    const dueCandidates = [localProgress.dueAt, remoteProgress.dueAt]
      .filter(Boolean)
      .sort();
    result.concepts[concept.id] = {
      mastery: Math.max(
        localProgress.mastery || 0,
        remoteProgress.mastery || 0,
      ),
      seen: Math.max(
        localProgress.seen || 0,
        remoteProgress.seen || 0,
      ),
      dueRound: Math.max(
        localProgress.dueRound || 1,
        remoteProgress.dueRound || 1,
      ),
      dueAt: dueCandidates[0] || new Date().toISOString(),
      lastRound: Math.max(
        localProgress.lastRound || 0,
        remoteProgress.lastRound || 0,
      ),
      lastResult: newer.lastResult || null,
      variantCursor: Math.max(
        localProgress.variantCursor || 0,
        remoteProgress.variantCursor || 0,
      ),
      lastMasteryDate: [localProgress.lastMasteryDate, remoteProgress.lastMasteryDate]
        .filter(Boolean)
        .sort()
        .at(-1) || null,
      errorCounts,
    };
  });

  const historyByKey = new Map();
  [
    ...(remoteState.history || []),
    ...(localState.history || []),
  ].forEach((entry) => {
    const key = `${entry.completedAt || "unknown"}|${entry.mode || "mixed"}|${entry.chapterId || ""}|${entry.round}`;
    historyByKey.set(key, entry);
  });
  result.history = [...historyByKey.values()]
    .sort((a, b) =>
      String(a.completedAt || "").localeCompare(String(b.completedAt || "")),
    )
    .slice(-30);

  const sessions = {};
  [remoteState, localState].forEach((candidate) => {
    Object.entries(candidate.pausedSessions || {}).forEach(([key, session]) => {
      if (normalizeSession(session)) sessions[key] = session;
    });
    if (normalizeSession(candidate.activeSession)) {
      sessions[sessionKey(candidate.activeSession)] = candidate.activeSession;
    }
  });
  result.activeSession = normalizeSession(
    localState.activeSession || remoteState.activeSession || null,
  );
  if (result.activeSession) {
    delete sessions[sessionKey(result.activeSession)];
  }
  result.pausedSessions = sessions;
  return result;
}

function applyRemoteProgressRow(row) {
  if (!row || !cloudUser) return false;
  const incomingRevision = Number(row.revision || 0);
  if (!incomingRevision || incomingRevision <= cloudRevision || !row.state) {
    return false;
  }
  const mayHaveLocalChanges =
    cloudStatus !== "saved" || cloudSaveInFlight || cloudSaveQueued;
  const merged = mergeStates(state, row.state);
  merged.ownerId = cloudUser.id;
  cloudRevision = incomingRevision;
  suppressCloudSave = true;
  state = merged;
  saveState();
  suppressCloudSave = false;
  setCloudStatus(
    "saved",
    "已接收另一台设备的最新进度。",
  );
  if (mayHaveLocalChanges) {
    if (cloudSaveInFlight) cloudSaveQueued = true;
    else scheduleCloudSave();
  }
  if (
    app.querySelector(".home-view") &&
    !app.querySelector(".quiz-view")
  ) {
    renderHome();
  }
  return true;
}

async function pullCloudProgress({ manual = false } = {}) {
  if (!cloudUser || !window.SeismicCloud || cloudSaveInFlight) return false;
  if (navigator.onLine === false) return false;
  try {
    const { data, error } = await window.SeismicCloud.loadProgress(
      cloudUser.id,
    );
    if (error) throw error;
    if (!data) return false;
    const applied = applyRemoteProgressRow(data);
    if (manual && !applied) {
      setCloudStatus("saved", "当前已经是最新进度。");
    }
    return applied;
  } catch (error) {
    console.warn("Unable to check remote progress:", error);
    return false;
  }
}

function stopCloudSubscriptions() {
  if (cloudSubscriptionCleanup) {
    cloudSubscriptionCleanup();
    cloudSubscriptionCleanup = null;
  }
  window.clearInterval(cloudPullTimer);
  cloudPullTimer = null;
}

function startCloudSubscriptions(user) {
  stopCloudSubscriptions();
  cloudSubscriptionCleanup = window.SeismicCloud.subscribeProgress(
    user.id,
    (payload) => {
      if (payload.eventType === "DELETE") return;
      applyRemoteProgressRow(payload.new);
    },
  );
  cloudPullTimer = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      pullCloudProgress();
    }
  }, 4000);
}

async function enterAccount(user, authEvent = "") {
  cloudUser = user;
  stopCloudSubscriptions();
  setCloudStatus("loading", "正在读取账号里的学习进度。");
  try {
    const { data, error } = await window.SeismicCloud.loadProgress(user.id);
    if (error) throw error;
    const remoteState = data?.state || null;
    cloudRevision = Number(data?.revision || 0);
    const localCanMigrate =
      !state.ownerId ||
      state.ownerId === user.id;
    let nextState;
    let shouldUpload = false;

    if (remoteState) {
      if (localCanMigrate && hasMeaningfulProgress(state)) {
        nextState = mergeStates(state, remoteState);
        shouldUpload = true;
        authView.message = "已将本机进度与账号进度合并。";
        authView.messageTone = "success";
      } else {
        nextState = JSON.parse(JSON.stringify(remoteState));
      }
    } else if (localCanMigrate) {
      nextState = JSON.parse(JSON.stringify(state));
      shouldUpload = true;
    } else {
      nextState = freshState();
      shouldUpload = true;
    }

    nextState.ownerId = user.id;
    suppressCloudSave = true;
    state = nextState;
    saveState();
    suppressCloudSave = false;
    setCloudStatus("saved");
    if (shouldUpload) await flushCloudSave();
    startCloudSubscriptions(user);
    if (state.activeSession) renderQuiz();
    else renderHome();
  } catch (error) {
    console.error("Unable to load account progress:", error);
    setCloudStatus(
      "error",
      "账号已经登录，但暂时无法读取云端进度。请稍后刷新重试。",
    );
    renderHome();
  }
}

async function bootApplication() {
  if (!window.SeismicCloud) {
    authView.mode = "error";
    authView.message = "云端组件没有加载成功，请刷新页面重试。";
    authView.messageTone = "error";
    renderAuthScreen();
    return;
  }
  renderAuthScreen("loading");
  window.SeismicCloud.onAuthStateChange(async (event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      authView.mode = "reset";
      authView.message = "邮箱验证成功，请为账号设置一个新密码。";
      authView.messageTone = "success";
      renderAuthScreen();
      return;
    }
    if (event === "SIGNED_OUT" || !session?.user) {
      stopCloudSubscriptions();
      cloudUser = null;
      cloudRevision = 0;
      window.clearTimeout(cloudSaveTimer);
      window.clearTimeout(cloudRetryTimer);
      authView.mode = "login";
      authView.message = event === "SIGNED_OUT" ? "你已安全退出当前账号。" : "";
      authView.messageTone = event === "SIGNED_OUT" ? "success" : "neutral";
      renderAuthScreen();
      return;
    }
    if (!cloudUser || cloudUser.id !== session.user.id) {
      await enterAccount(session.user, event);
    }
  });

  const { data, error } = await window.SeismicCloud.getSession();
  if (error) {
    console.error("Unable to restore session:", error);
  }
  if (data?.session?.user) {
    if (!cloudUser) await enterAccount(data.session.user, "INITIAL_SESSION");
  } else {
    renderAuthScreen();
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function masteryAverage(ids = CONCEPTS.map((concept) => concept.id)) {
  if (!ids.length) return 0;
  const total = ids.reduce(
    (sum, id) => sum + (state.concepts[id]?.mastery || 0),
    0,
  );
  return total / (ids.length * MASTERY_MAX);
}

function masteryPercent(ids) {
  return Math.round(masteryAverage(ids) * 100);
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isDueNow(progress, now = Date.now()) {
  if (!progress.dueAt) return true;
  const dueTime = Date.parse(progress.dueAt);
  return Number.isNaN(dueTime) || dueTime <= now;
}

function dueNowCount(ids = CONCEPTS.map((concept) => concept.id)) {
  return ids.filter((id) => {
    const progress = state.concepts[id];
    return progress.seen > 0 && isDueNow(progress);
  }).length;
}

function nextReviewDate(mastery) {
  const intervalsInDays = [2 / 24, 0.5, 1, 3, 7, 14];
  const days = intervalsInDays[Math.min(mastery, intervalsInDays.length - 1)];
  return new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
}

function conceptStatusText(conceptId) {
  const progress = state.concepts[conceptId];
  if (progress.seen === 0) return "尚未练习";
  if (progress.mastery < MASTERY_MAX && isDueNow(progress)) {
    return "已到复习时间";
  }
  if (progress.mastery >= 4) return "已经稳固";
  if (progress.mastery === 3) return "接近稳固";
  if (progress.lastResult === "wrong") return "需要重新加固";
  if (progress.lastResult === "partial") return "能想起一部分";
  return "已经初步记住";
}

function roundTheme(roundNumber) {
  const themes = [
    {
      kicker: "基础骨架",
      title: "先认出每个概念在说什么",
      description:
        "从五个知识模块各取一个入口，用辨认题建立第一张记忆地图。",
    },
    {
      kicker: "补齐新知识",
      title: "把还没见过的概念接进框架",
      description:
        "优先处理上一轮薄弱点，再补充新概念；问题会轮换不同的提问方式。",
    },
    {
      kicker: "加固薄弱点",
      title: "让容易混淆的结论经得起追问",
      description:
        "错过的概念会以判断、场景或主动回忆形式再次出现，而不是原题照抄。",
    },
    {
      kicker: "主动回忆",
      title: "不看选项，把因果链完整说出来",
      description:
        "重点检查你能否脱离关键词提示，独立复述机制、条件与地震学意义。",
    },
  ];
  return themes[(Math.max(roundNumber, 1) - 1) % themes.length];
}

function takeNextQuestion(conceptId) {
  const concept = CONCEPT_BY_ID.get(conceptId);
  const progress = state.concepts[conceptId];
  const variant = progress.variantCursor % concept.questions.length;
  progress.variantCursor += 1;
  return { conceptId, variant };
}

function shuffleWithSeed(items, seed) {
  const shuffled = [...items];
  let value = seed * 2654435761;
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    value = (value * 1664525 + 1013904223) >>> 0;
    const swapIndex = value % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

function selectMixedRoundItems(scheduleRound, mixedRoundNumber) {
  let orderedIds;
  if (mixedRoundNumber === 1) {
    orderedIds = [...INITIAL_ROUND];
  } else {
    const progressList = CONCEPTS.map((concept, index) => ({
      id: concept.id,
      index,
      progress: state.concepts[concept.id],
    }));
    const curriculumIndex = new Map(
      CURRICULUM_ORDER.map((id, index) => [id, index]),
    );
    const dueSeen = progressList
      .filter(
        (entry) =>
          entry.progress.seen > 0 &&
          isDueNow(entry.progress),
      )
      .sort(
        (a, b) =>
          a.progress.mastery - b.progress.mastery ||
          Date.parse(a.progress.dueAt || 0) -
            Date.parse(b.progress.dueAt || 0) ||
          a.progress.lastRound - b.progress.lastRound,
      );
    const unseen = progressList
      .filter((entry) => entry.progress.seen === 0)
      .sort(
        (a, b) =>
          (curriculumIndex.get(a.id) ?? 99) -
          (curriculumIndex.get(b.id) ?? 99),
      );
    const upcoming = progressList
      .filter(
        (entry) =>
          entry.progress.seen > 0 &&
          !isDueNow(entry.progress),
      )
      .sort(
        (a, b) =>
          a.progress.mastery - b.progress.mastery ||
          Date.parse(a.progress.dueAt || 0) -
            Date.parse(b.progress.dueAt || 0) ||
          a.progress.lastRound - b.progress.lastRound,
      );
    orderedIds = [...dueSeen, ...unseen, ...upcoming]
      .map((entry) => entry.id)
      .slice(0, ROUND_SIZE);
  }

  return orderedIds.map(takeNextQuestion);
}

function selectChapterRoundItems(chapterId, scheduleRound, chapterRoundNumber) {
  const chapterConcepts = CONCEPTS.filter(
    (concept) => concept.module === chapterId,
  );
  const conceptCount = chapterConcepts.length;
  const baseCount = Math.floor(CHAPTER_ROUND_SIZE / conceptCount);
  const remainder = CHAPTER_ROUND_SIZE % conceptCount;
  const priorityOrder = [...chapterConcepts].sort((a, b) => {
    const progressA = state.concepts[a.id];
    const progressB = state.concepts[b.id];
    return (
      progressA.mastery - progressB.mastery ||
      progressA.dueRound - progressB.dueRound ||
      progressA.lastRound - progressB.lastRound
    );
  });
  const extraIds = new Set(
    priorityOrder.slice(0, remainder).map((concept) => concept.id),
  );
  const allocation = new Map(
    chapterConcepts.map((concept) => [
      concept.id,
      baseCount + (extraIds.has(concept.id) ? 1 : 0),
    ]),
  );

  const items = [];
  chapterConcepts.forEach((concept) => {
    const count = allocation.get(concept.id) || 0;
    for (let index = 0; index < count; index += 1) {
      items.push(takeNextQuestion(concept.id));
    }
  });
  return shuffleWithSeed(
    items,
    chapterRoundNumber * 97 + chapterNumber(chapterId) * 11,
  );
}

function startMixedRound() {
  if (state.activeSession) {
    renderQuiz();
    return;
  }
  const scheduleRound = state.totalRounds + 1;
  const roundNumber = state.mixedRounds + 1;
  const items = selectMixedRoundItems(scheduleRound, roundNumber);
  state.totalRounds = scheduleRound;
  state.mixedRounds = roundNumber;
  state.preferredMode = "mixed";
  state.activeSession = {
    mode: "mixed",
    chapterId: null,
    roundNumber,
    scheduleRound,
    items,
    answers: Array(items.length).fill(null),
    currentIndex: 0,
    startedAt: new Date().toISOString(),
    recallDraft: ["", "", "", ""],
    recallRevealed: false,
    shownLearnCards: [],
    hintLevel: 0,
  };
  saveState();
  renderQuiz();
}

function startChapterRound(chapterId) {
  if (state.activeSession) {
    renderQuiz();
    return;
  }
  if (!MODULE_BY_ID.has(chapterId)) return;
  const scheduleRound = state.totalRounds + 1;
  const roundNumber = (state.chapterRounds[chapterId] || 0) + 1;
  const items = selectChapterRoundItems(
    chapterId,
    scheduleRound,
    roundNumber,
  );
  state.totalRounds = scheduleRound;
  state.chapterRounds[chapterId] = roundNumber;
  state.preferredMode = "chapter";
  state.activeSession = {
    mode: "chapter",
    chapterId,
    roundNumber,
    scheduleRound,
    items,
    answers: Array(items.length).fill(null),
    currentIndex: 0,
    startedAt: new Date().toISOString(),
    recallDraft: ["", "", "", ""],
    recallRevealed: false,
    shownLearnCards: [],
    hintLevel: 0,
  };
  saveState();
  renderQuiz();
}

function startRound(chapterId = null) {
  if (chapterId) {
    startChapterRound(chapterId);
  } else {
    startMixedRound();
  }
}

function getCurrentQuestion(session) {
  const item = session.items[session.currentIndex];
  const concept = CONCEPT_BY_ID.get(item.conceptId);
  return {
    item,
    concept,
    question: concept.questions[item.variant],
  };
}

function recordAnswer(quality, meta = {}) {
  const session = state.activeSession;
  if (!session || session.answers[session.currentIndex]) return;
  const { item } = getCurrentQuestion(session);
  const progress = state.concepts[item.conceptId];
  const scheduleRound = session.scheduleRound;
  const assistedCorrect =
    quality >= 1 && Number(session.hintLevel || 0) > 0;
  const effectiveQuality = assistedCorrect ? 0.5 : quality;
  const today = localDateKey();

  session.answers[session.currentIndex] = {
    quality: effectiveQuality,
    assistedCorrect,
    hintLevel: Number(session.hintLevel || 0),
    ...meta,
  };
  progress.seen += 1;
  progress.lastRound = scheduleRound;
  progress.lastResult =
    effectiveQuality >= 1
      ? "correct"
      : effectiveQuality > 0
        ? "partial"
        : "wrong";

  if (effectiveQuality >= 1 && progress.lastMasteryDate !== today) {
    progress.mastery = Math.min(MASTERY_MAX, progress.mastery + 1);
    progress.lastMasteryDate = today;
  } else if (effectiveQuality <= 0) {
    progress.mastery = Math.max(0, progress.mastery - 1);
  }

  if (effectiveQuality < 1) {
    progress.dueRound = scheduleRound + 1;
    progress.dueAt = new Date(
      Date.now() +
        (effectiveQuality > 0 ? 6 : 2) * 60 * 60 * 1000,
    ).toISOString();
  } else {
    const interval = MASTERY_INTERVALS[progress.mastery] || 1;
    progress.dueRound = scheduleRound + interval;
    progress.dueAt = nextReviewDate(progress.mastery);
  }

  state.totalAnswers += 1;
  state.totalScore += effectiveQuality;
  if (effectiveQuality >= 1) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  } else {
    state.streak = 0;
  }
  session.recallDraft = ["", "", "", ""];
  session.recallRevealed = false;
  session.hintLevel = 0;
  saveState();
  renderQuiz();
}

function finishRound() {
  const session = state.activeSession;
  if (!session) return;
  const score = session.answers.reduce(
    (sum, answer) => sum + (answer?.quality || 0),
    0,
  );
  const maxScore = session.items.length;
  const percent = Math.round((score / maxScore) * 100);
  const missed = session.items
    .map((item, index) => ({
      ...item,
      answer: session.answers[index],
    }))
    .filter((item) => (item.answer?.quality || 0) < 1)
    .map((item) => item.conceptId);

  state.history.push({
    mode: session.mode,
    chapterId: session.chapterId,
    round: session.roundNumber,
    scheduleRound: session.scheduleRound,
    score,
    maxScore,
    percent,
    missed,
    completedAt: new Date().toISOString(),
  });
  state.history = state.history.slice(-20);
  lastSummary = {
    mode: session.mode,
    chapterId: session.chapterId,
    round: session.roundNumber,
    scheduleRound: session.scheduleRound,
    score,
    maxScore,
    percent,
    missed,
    distractors: session.items
      .map((item, index) => ({
        ...item,
        answer: session.answers[index],
      }))
      .filter((item) => (item.answer?.quality || 0) > 0)
      .map((item) => item.conceptId),
  };
  state.activeSession = null;
  saveState();
  renderSummary();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function authErrorMessage(error) {
  const message = String(error?.message || error || "");
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "邮箱或密码不正确，请重新检查。";
  }
  if (lower.includes("email not confirmed")) {
    return "邮箱还没有确认，请先打开注册确认邮件。";
  }
  if (lower.includes("user already registered")) {
    return "这个邮箱已经注册过，请直接登录或找回密码。";
  }
  if (lower.includes("password should be at least")) {
    return "密码至少需要 8 位。";
  }
  if (lower.includes("rate limit") || lower.includes("too many")) {
    return "操作过于频繁，请稍等一分钟再试。";
  }
  if (lower.includes("unable to validate email") || lower.includes("invalid email")) {
    return "请输入有效的邮箱地址。";
  }
  if (lower.includes("network") || lower.includes("fetch")) {
    return "网络连接失败，请检查网络后再试。";
  }
  return message || "操作没有成功，请稍后重试。";
}

function renderAuthScreen(statusOverride = "") {
  const mode = authView.mode;
  const busy = Boolean(authView.busy);
  const loading = mode === "loading" || statusOverride === "loading";
  const hasLocalProgress =
    hasMeaningfulProgress(state) && !state.ownerId;
  const hasCachedAccountProgress =
    hasMeaningfulProgress(state) && Boolean(state.ownerId);
  const messageClass =
    authView.messageTone === "error"
      ? "auth-message error"
      : authView.messageTone === "success"
        ? "auth-message success"
        : "auth-message";
  let form = "";

  if (loading) {
    form = `
      <div class="auth-loading" role="status">
        <span class="auth-spinner" aria-hidden="true"></span>
        <strong>正在连接你的学习进度</strong>
        <p>请稍候，正在检查登录状态。</p>
      </div>
    `;
  } else if (mode === "error") {
    form = `
      <div class="auth-form-head">
        <p class="eyebrow">Connection problem</p>
        <h2>暂时无法连接云端</h2>
        <p>${authView.message}</p>
      </div>
      <button class="button button-primary button-wide" type="button" data-action="reload-page">重新加载</button>
    `;
  } else if (mode === "reset") {
    form = `
      <form data-auth-form="reset" class="auth-form">
        <div class="auth-form-head">
          <p class="eyebrow">Reset password</p>
          <h2>设置新密码</h2>
          <p>请输入至少 8 位的新密码。设置后会自动进入账号。</p>
        </div>
        ${authView.message ? `<div class="${messageClass}" role="status">${authView.message}</div>` : ""}
        <label class="auth-field">
          <span>新密码</span>
          <input type="password" name="password" autocomplete="new-password" minlength="8" required placeholder="至少 8 位" ${busy ? "disabled" : ""}>
        </label>
        <label class="auth-field">
          <span>再输入一次</span>
          <input type="password" name="confirmPassword" autocomplete="new-password" minlength="8" required placeholder="确认新密码" ${busy ? "disabled" : ""}>
        </label>
        <button class="button button-primary button-wide" type="submit" ${busy ? "disabled" : ""}>${busy ? "正在保存…" : "保存新密码"}</button>
      </form>
    `;
  } else if (mode === "forgot") {
    form = `
      <form data-auth-form="forgot" class="auth-form">
        <div class="auth-form-head">
          <p class="eyebrow">Password recovery</p>
          <h2>找回密码</h2>
          <p>输入注册邮箱，我们会发送一封密码重置邮件。</p>
        </div>
        ${authView.message ? `<div class="${messageClass}" role="status">${authView.message}</div>` : ""}
        <label class="auth-field">
          <span>邮箱</span>
          <input type="email" name="email" autocomplete="email" value="${escapeHtml(authView.lastEmail || "")}" required placeholder="name@example.com" ${busy ? "disabled" : ""}>
        </label>
        <button class="button button-primary button-wide" type="submit" ${busy ? "disabled" : ""}>${busy ? "正在发送…" : "发送重置邮件"}</button>
        <button class="button button-quiet button-wide" type="button" data-action="auth-mode" data-auth-mode="login">返回登录</button>
      </form>
    `;
  } else {
    const isRegister = mode === "register";
    form = `
      <form data-auth-form="${isRegister ? "register" : "login"}" class="auth-form">
        <div class="auth-form-head">
          <p class="eyebrow">${isRegister ? "Create account" : "Welcome back"}</p>
          <h2>${isRegister ? "创建学习账号" : "登录后继续练习"}</h2>
          <p>${isRegister ? "账号进度会独立保存，并在不同设备间同步。" : "换一台设备或重新打开网页，也能接着原来的内容练习。"}</p>
        </div>
        ${authView.message ? `<div class="${messageClass}" role="status">${authView.message}</div>` : ""}
        <label class="auth-field">
          <span>邮箱账号</span>
          <input type="email" name="email" autocomplete="email" value="${escapeHtml(authView.lastEmail || "")}" required placeholder="name@example.com" ${busy ? "disabled" : ""}>
        </label>
        <label class="auth-field">
          <span>密码</span>
          <input type="password" name="password" autocomplete="${isRegister ? "new-password" : "current-password"}" minlength="8" required placeholder="至少 8 位" ${busy ? "disabled" : ""}>
        </label>
        ${
          isRegister
            ? `
              <label class="auth-field">
                <span>确认密码</span>
                <input type="password" name="confirmPassword" autocomplete="new-password" minlength="8" required placeholder="再次输入密码" ${busy ? "disabled" : ""}>
              </label>
            `
            : ""
        }
        <button class="button button-primary button-wide" type="submit" ${busy ? "disabled" : ""}>${busy ? "请稍候…" : isRegister ? "注册并保存进度" : "登录"}</button>
        ${
          isRegister
            ? `<p class="auth-tip">注册后需要打开邮箱确认链接。确认完成会自动回到本页，并合并当前浏览器里的进度。</p>`
            : `<button class="auth-text-button" type="button" data-action="auth-mode" data-auth-mode="forgot">忘记密码？</button>`
        }
      </form>
    `;
  }

  app.innerHTML = `
    <main class="auth-shell">
      <header class="auth-topbar">
        <div class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M3 17h5l2.5-8 4.2 15 3.4-19 3.3 16 2.3-8 2 4H29" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="brand-copy"><strong>Seismic Recall</strong><span>账号版 · 云端进度</span></span>
        </div>
        <span class="auth-secure-note">受保护的个人进度</span>
      </header>
      <section class="auth-layout">
        <div class="auth-story">
          <p class="eyebrow">Your progress follows you</p>
          <h1>把练过的每一轮<br />稳稳留在账号里</h1>
          <p>登录后，混合练习、章节进度、理解工坊中的掌握度和未完成轮次都能跨设备继续。</p>
          <div class="auth-benefits">
            <span><b>01</b>服务器保存掌握度、错题和复习时间</span>
            <span><b>02</b>首次登录自动合并当前浏览器里的进度</span>
            <span><b>03</b>每位用户只能访问自己的学习记录</span>
          </div>
        </div>
        <section class="auth-card">
          ${
            !loading && mode !== "error" && mode !== "reset"
              ? `
                <div class="auth-tabs" role="tablist" aria-label="账号操作">
                  <button type="button" role="tab" aria-selected="${mode === "login"}" data-action="auth-mode" data-auth-mode="login">登录</button>
                  <button type="button" role="tab" aria-selected="${mode === "register"}" data-action="auth-mode" data-auth-mode="register">注册</button>
                </div>
              `
              : ""
          }
          ${form}
          ${
            hasLocalProgress && !loading
              ? `<div class="local-migration-note"><strong>检测到本机进度</strong><span>首次登录时会自动合并到账号，不会覆盖已有记录。</span></div>`
              : hasCachedAccountProgress && !loading
                ? `<div class="local-migration-note"><strong>本机保留上次账号缓存</strong><span>登录同一账号会与云端合并；登录其他账号时会加载那个账号自己的进度。</span></div>`
              : ""
          }
        </section>
      </section>
      <footer class="auth-footer">密码由 Supabase Auth 安全处理；网页不会保存或看到你的明文密码。</footer>
    </main>
  `;
}

function renderTopbar(mode = "home") {
  return `
    <header class="topbar">
      <button class="brand" type="button" data-action="home" aria-label="返回学习台">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M3 17h5l2.5-8 4.2 15 3.4-19 3.3 16 2.3-8 2 4H29" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="brand-copy">
          <strong>Seismic Recall</strong>
          <span>地震学 · 分轮主动回忆</span>
        </span>
      </button>
      <div class="top-actions">
        <button class="sync-pill" type="button" data-action="retry-sync" data-sync-status data-status="${cloudStatus}" title="点击重新同步。${escapeHtml(cloudStatusDetail || cloudStatusLabel(cloudStatus))}">${cloudStatusLabel(cloudStatus)}</button>
        <span class="account-email" title="${escapeHtml(cloudUser?.email || "当前账号")}">${escapeHtml(cloudUser?.email || "当前账号")}</span>
        <button class="button button-quiet" type="button" data-action="logout"><span>退出</span></button>
        ${
          mode === "home"
            ? `<button class="button button-quiet" type="button" data-action="reset"><span>清除进度</span></button>`
            : `<button class="button button-quiet" type="button" data-action="home"><span>暂存并返回</span></button>`
        }
      </div>
    </header>
  `;
}

function renderHistoryRows() {
  return [...state.history]
    .slice(-5)
    .reverse()
    .map((entry) => {
      const isChapter = entry.mode === "chapter";
      const label = isChapter
        ? `C${chapterNumber(entry.chapterId)}`
        : `R${entry.round}`;
      const title = isChapter
        ? `第 ${chapterNumber(entry.chapterId)} 章 · 本章第 ${entry.round} 轮`
        : `智能混合第 ${entry.round} 轮`;
      return `
        <li class="history-row">
          <span class="history-round">${label}</span>
          <div>
            <strong>${title}</strong>
            <span>${entry.score} / ${entry.maxScore} 个概念完整答出 · ${entry.percent}%</span>
          </div>
          <span class="history-score">${entry.percent >= 80 ? "稳固" : entry.percent >= 55 ? "加固" : "重练"}</span>
        </li>
      `;
    })
    .join("");
}

function renderModeSwitch(activeMode, session) {
  const lockedOtherMode = Boolean(
    session && session.mode !== activeMode,
  );
  return `
    <nav class="study-mode-switch" aria-label="复习模式">
      <button
        class="mode-option ${activeMode === "mixed" ? "active" : ""}"
        type="button"
        data-action="set-mode"
        data-mode="mixed"
        aria-pressed="${activeMode === "mixed"}"
        ${session && session.mode !== "mixed" ? "disabled" : ""}
      >
        <span class="mode-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 17h16M8 4v6M16 14v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </span>
        <span><strong>智能混合</strong><small>跨章节优先补齐薄弱点</small></span>
      </button>
      <button
        class="mode-option ${activeMode === "chapter" ? "active" : ""}"
        type="button"
        data-action="set-mode"
        data-mode="chapter"
        aria-pressed="${activeMode === "chapter"}"
        ${session && session.mode !== "chapter" ? "disabled" : ""}
      >
        <span class="mode-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 20a3 3 0 0 1 3-3h8" stroke="currentColor" stroke-width="2"/></svg>
        </span>
        <span><strong>章节精练</strong><small>一次只攻下一章</small></span>
      </button>
      <button
        class="mode-option ${activeMode === "workshop" ? "active" : ""}"
        type="button"
        data-action="set-mode"
        data-mode="workshop"
        aria-pressed="${activeMode === "workshop"}"
        ${session ? "disabled" : ""}
      >
        <span class="mode-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5 12 3l8 3.5-8 3.5-8-3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m4 12 8 3.5 8-3.5M4 17.5 12 21l8-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span><strong>理解工坊</strong><small>微课、排序与图示辨认</small></span>
      </button>
    </nav>
    ${
      lockedOtherMode
        ? `<p class="mode-lock-note">当前轮次完成或暂存前，会保持当前模式；章节进度与其他模式共享。</p>`
        : ""
    }
  `;
}

function renderMixedDashboard(session, activeCount, stableCount) {
  const nextRound = state.mixedRounds + 1;
  const theme = roundTheme(nextRound);
  const weakConcepts = [...CONCEPTS]
    .sort((a, b) => {
      const progressA = state.concepts[a.id];
      const progressB = state.concepts[b.id];
      return (
        progressA.mastery - progressB.mastery ||
        Number(Boolean(progressB.lastResult === "wrong")) -
          Number(Boolean(progressA.lastResult === "wrong")) ||
        progressA.seen - progressB.seen
      );
    })
    .slice(0, 4);
  const focusItems = weakConcepts
    .map(
      (concept, index) => `
        <li class="focus-item">
          <span class="focus-index">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>${concept.label}</strong>
            <span>${conceptStatusText(concept.id)}</span>
          </div>
        </li>
      `,
    )
    .join("");
  const moduleCards = MODULES.map((module) => {
    const moduleConcepts = CONCEPTS.filter(
      (concept) => concept.module === module.id,
    );
    const modulePercent = masteryPercent(
      moduleConcepts.map((concept) => concept.id),
    );
    const items = moduleConcepts
      .map(
        (concept) =>
          `<li class="${state.concepts[concept.id].mastery >= 3 ? "mastered" : ""}">${concept.label}</li>`,
      )
      .join("");
    return `
      <article class="module-tile">
        <div class="module-top">
          <strong>${module.name}</strong>
          <span>${modulePercent}%</span>
        </div>
        <div class="bar-track" aria-hidden="true">
          <div class="bar-fill" style="width:${modulePercent}%"></div>
        </div>
        <ul>${items}</ul>
      </article>
    `;
  }).join("");

  const isActive = session?.mode === "mixed";
  const actionLabel = isActive
    ? `继续第 ${session.roundNumber} 轮`
    : state.mixedRounds === 0
      ? "开始第 1 轮"
      : `开始第 ${nextRound} 轮`;
  const actionDescription = isActive
    ? `本轮已经完成 ${session.answers.filter(Boolean).length} / ${session.items.length}。进度已自动保存，可以从当前题继续。`
    : theme.description;

  return `
    <section class="home-grid">
      <article class="panel panel-teal round-panel">
        <div>
          <p class="round-kicker">${isActive ? `Round ${session.roundNumber} · in progress` : theme.kicker}</p>
          <h2>${isActive ? `第 ${session.roundNumber} 轮尚未完成` : theme.title}</h2>
          <p>${actionDescription}</p>
        </div>
        <button class="button button-primary" type="button" data-action="${isActive ? "resume" : "start"}">
          ${actionLabel}
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </article>
      <aside class="panel">
        <div class="section-heading" style="margin:0 0 14px">
          <h2 style="font-size:1.2rem">这一轮先看哪里</h2>
        </div>
        <ol class="focus-list">${focusItems}</ol>
      </aside>
    </section>
    <div class="section-heading">
      <div><h2>知识地图</h2></div>
      <p>每个概念经过多次不同形式回忆后才会逐渐稳固；进度条是练习记录，不代表一次背诵就永久记住。</p>
    </div>
    <section class="module-grid" aria-label="五个知识模块">${moduleCards}</section>
    ${renderStudyTips(activeCount, stableCount)}
  `;
}

function renderChapterDashboard(session) {
  const activeChapter =
    session?.mode === "chapter" ? session.chapterId : null;
  const cards = MODULES.map((module, index) => {
    const concepts = CONCEPTS.filter(
      (concept) => concept.module === module.id,
    );
    const percent = masteryPercent(concepts.map((concept) => concept.id));
    const completedRounds = state.chapterRounds[module.id] || 0;
    const isActive = activeChapter === module.id;
    const blocked = Boolean(session && !isActive);
    const nextRound = completedRounds + 1;
    const statusRows = concepts
      .map(
        (concept) => `
          <li class="${state.concepts[concept.id].mastery >= 3 ? "mastered" : ""}">
            <span>${concept.label}</span>
            <em>${conceptStatusText(concept.id)}</em>
          </li>
        `,
      )
      .join("");
    return `
      <article class="chapter-card ${isActive ? "active" : ""}">
        <div class="chapter-card-top">
          <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
          <span class="chapter-rounds">${completedRounds ? `已练 ${completedRounds} 轮` : "尚未开始"}</span>
        </div>
        <h3>第 ${index + 1} 章 · ${module.name}</h3>
        <p>${module.description}</p>
        <div class="chapter-mastery">
          <span>本章掌握度</span><strong>${percent}%</strong>
        </div>
        <div class="bar-track" aria-hidden="true">
          <div class="bar-fill" style="width:${percent}%"></div>
        </div>
        <ul class="chapter-concepts">${statusRows}</ul>
        <button
          class="button ${isActive ? "button-primary" : "button-secondary"}"
          type="button"
          data-action="${isActive ? "resume" : "start"}"
          ${isActive ? "" : `data-chapter="${module.id}"`}
          ${blocked ? "disabled" : ""}
        >
          ${
            isActive
              ? `继续本章第 ${session.roundNumber} 轮`
              : completedRounds
                ? `再练本章第 ${nextRound} 轮`
                : "开始本章"
          }
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </article>
    `;
  }).join("");

  return `
    ${
      activeChapter
        ? `
          <section class="panel panel-teal round-panel chapter-resume-panel">
            <div>
              <p class="round-kicker">Chapter ${chapterNumber(activeChapter)} · in progress</p>
              <h2>第 ${chapterNumber(activeChapter)} 章正在进行</h2>
              <p>${chapterName(activeChapter)} · 本章第 ${session.roundNumber} 轮已完成 ${session.answers.filter(Boolean).length} / ${session.items.length}。</p>
            </div>
            <button class="button button-primary" type="button" data-action="resume">继续本章</button>
          </section>
        `
        : ""
    }
    <div class="section-heading">
      <div><h2>按章节复习</h2></div>
      <p>每章一轮 6 题。可以先把一章练顺，再进入下一章；掌握度与智能混合模式共享。</p>
    </div>
    <section class="chapter-grid" aria-label="五个章节">${cards}</section>
    ${renderStudyTips()}
  `;
}

function renderLessonCard(concept) {
  const lesson = LESSONS[concept.id];
  const isOpen = openLessonId === concept.id;
  const progress = state.concepts[concept.id];
  return `
    <article class="lesson-card ${isOpen ? "open" : ""}">
      <div class="lesson-card-head">
        <div>
          <span class="lesson-number">${MODULE_BY_ID.get(concept.module).name}</span>
          <h3>${concept.label}</h3>
        </div>
        <span class="lesson-percent">${progress.mastery}/${MASTERY_MAX}</span>
      </div>
      <p>${concept.memory}</p>
      <button
        class="button ${isOpen ? "button-secondary" : "button-primary"}"
        type="button"
        data-action="toggle-lesson"
        data-concept="${concept.id}"
        aria-expanded="${isOpen}"
      >
        ${isOpen ? "收起微课" : "先学一分钟"}
      </button>
      ${
        isOpen
          ? `
            <div class="lesson-detail">
              <div class="lesson-chain" aria-label="因果链">
                ${lesson.chain
                  .map(
                    (step, index) =>
                      `<span><b>${index + 1}</b>${step}</span>`,
                  )
                  .join('<i aria-hidden="true">→</i>')}
              </div>
              <div class="lesson-terms">
                ${lesson.terms.map((term) => `<span class="keyword">${term}</span>`).join("")}
              </div>
              <div class="lesson-note">
                <strong>容易混淆</strong>
                <p>${lesson.pitfall}</p>
              </div>
              <div class="lesson-note">
                <strong>一个例子</strong>
                <p>${lesson.example}</p>
              </div>
            </div>
          `
          : ""
      }
    </article>
  `;
}

function renderOrderWorkshop() {
  const chooser = `
    <div class="order-choice-list">
      ${CHAIN_CHALLENGE_IDS.map(
        (id, index) => `
          <button
            class="button ${activeOrderChallenge === id ? "button-primary" : "button-secondary"}"
            type="button"
            data-action="open-order"
            data-challenge="${id}"
          >
            ${index + 1}. ${CONCEPT_BY_ID.get(id).label}
          </button>
        `,
      ).join("")}
    </div>
  `;
  if (!activeOrderChallenge) {
    return `
      <div class="workshop-panel">
        <div class="section-heading" style="margin-top:0">
          <div><h2>因果链排序</h2></div>
          <p>把打乱的步骤按正确因果顺序依次点出来，检查你是真理解还是只记住了句子。</p>
        </div>
        ${chooser}
      </div>
    `;
  }
  const concept = CONCEPT_BY_ID.get(activeOrderChallenge);
  const lesson = LESSONS[activeOrderChallenge];
  const indexes = [...lesson.chain.keys()];
  const shuffled = [...indexes].sort((a, b) => {
    const scoreA = (a * 7 + 3) % lesson.chain.length;
    const scoreB = (b * 7 + 3) % lesson.chain.length;
    return scoreA - scoreB;
  });
  const selected = new Set(orderSelection);
  return `
    <div class="workshop-panel">
      <div class="section-heading" style="margin-top:0">
        <div><h2>因果链排序 · ${concept.label}</h2></div>
        <p>从上到下依次点击正确步骤。点击“重新打乱”可以重做。</p>
      </div>
      <div class="order-progress" aria-label="当前排序">
        ${
          orderSelection.length
            ? orderSelection
                .map(
                  (index, position) =>
                    `<span><b>${position + 1}</b>${lesson.chain[index]}</span>`,
                )
                .join("")
            : `<span class="empty-order">还没有选择步骤</span>`
        }
      </div>
      <div class="order-token-grid">
        ${shuffled
          .map(
            (index) => `
              <button
                class="order-token"
                type="button"
                data-action="order-token"
                data-index="${index}"
                ${selected.has(index) ? "disabled" : ""}
              >
                ${lesson.chain[index]}
              </button>
            `,
          )
          .join("")}
      </div>
      ${
        orderResult
          ? `<div class="feedback ${orderResult === "correct" ? "correct-feedback" : "wrong-feedback"}"><span class="feedback-icon">${orderResult === "correct" ? "✓" : "×"}</span><div><strong>${orderResult === "correct" ? "因果顺序完全正确" : "顺序还没有接上"}</strong><p>${orderResult === "correct" ? concept.memory : lesson.chain.join(" → ")}</p></div></div>`
          : ""
      }
      <div class="workshop-actions">
        <button class="button button-secondary" type="button" data-action="open-order" data-challenge="${activeOrderChallenge}">重新打乱</button>
        ${chooser}
      </div>
    </div>
  `;
}

function renderVisualChallenges() {
  return `
    <div class="workshop-panel">
      <div class="section-heading" style="margin-top:0">
        <div><h2>图示辨认</h2></div>
        <p>先看图选答案，再看解释。图形比文字更容易检查模态、相关峰和伸缩量。</p>
      </div>
      <div class="visual-challenge-grid">
        ${VISUAL_CHALLENGES.map((challenge) => {
          const answer = visualAnswers[challenge.id];
          const answered = Number.isInteger(answer);
          return `
            <article class="visual-challenge">
              <h3>${challenge.prompt}</h3>
              ${challenge.art}
              <div class="visual-options">
                ${challenge.options
                  .map(
                    (option, index) => `
                      <button
                        class="visual-option ${answered && index === challenge.answer ? "correct" : ""} ${answered && index === answer && index !== challenge.answer ? "wrong" : ""}"
                        type="button"
                        data-action="answer-visual"
                        data-challenge="${challenge.id}"
                        data-option="${index}"
                        ${answered ? "disabled" : ""}
                      >${String.fromCharCode(65 + index)}. ${option}</button>
                    `,
                  )
                  .join("")}
              </div>
              ${
                answered
                  ? `<div class="feedback ${answer === challenge.answer ? "correct-feedback" : "wrong-feedback"}"><span class="feedback-icon">${answer === challenge.answer ? "✓" : "×"}</span><div><strong>${answer === challenge.answer ? "看中了关键结构" : "再对照解析看一次"}</strong><p>${challenge.explanation}</p></div></div>`
                  : ""
              }
            </article>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderWorkshopDashboard() {
  return `
    <div class="section-heading">
      <div><h2>先学一分钟</h2></div>
      <p>每次只展开一个概念。先看一句人话、因果链、术语和易混提醒，再去做题或排序。</p>
    </div>
    <section class="lesson-grid">
      ${CONCEPTS.map(renderLessonCard).join("")}
    </section>
    ${renderOrderWorkshop()}
    ${renderVisualChallenges()}
  `;
}

function renderStudyTips() {
  return `
    <section class="study-bottom">
      <article class="small-panel">
        <h3>三种模式怎么配合</h3>
        <ol class="focus-list">
          <li class="focus-item"><span class="focus-index">01</span><div><strong>理解工坊：先学会</strong><span>先看一句人话、因果链、术语和易混点，再做排序与图示题。</span></div></li>
          <li class="focus-item"><span class="focus-index">02</span><div><strong>章节精练：把一章练顺</strong><span>首次遇到概念会先出现微课，不会时再用三级提示。</span></div></li>
          <li class="focus-item"><span class="focus-index">03</span><div><strong>智能混合：跨章迁移</strong><span>所有模式共享掌握记录，并按真实时间安排到期复习。</span></div></li>
        </ol>
      </article>
      <aside class="small-panel">
        <h3>最近轮次</h3>
        ${
          state.history.length
            ? `<ol class="history-list">${renderHistoryRows()}</ol>`
            : `<p class="empty-state">完成第一轮后，这里会记录章节或混合练习的结果。</p>`
        }
      </aside>
    </section>
  `;
}

function renderHome() {
  const session = state.activeSession;
  const activeMode = session?.mode || state.preferredMode || "mixed";
  const percent = masteryPercent();
  const activeCount = Object.values(state.concepts).filter(
    (progress) => progress.seen > 0,
  ).length;
  const stableCount = Object.values(state.concepts).filter(
    (progress) => progress.mastery >= 3,
  ).length;
  const isChapter = activeMode === "chapter";
  const isWorkshop = activeMode === "workshop";
  const dueCount = dueNowCount();

  app.innerHTML = `
    <div class="home-view">
      ${renderTopbar("home")}
      <section class="home-hero" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="eyebrow">${
            isWorkshop
              ? "Understanding workshop · learn before testing"
              : isChapter
                ? "Chapter practice · focused rounds"
                : "Active recall · spaced rounds"
          }</p>
          <h1 id="home-title">${
            isWorkshop
              ? `先看见因果链<br /><span>再去回忆和应用</span>`
              : isChapter
              ? `一次只攻下一章<br />把<span>局部因果练顺</span>`
              : `把概念从“看懂了”<br />练到<span>“想得起来”</span>`
          }</h1>
          <p class="hero-lead">${
            isWorkshop
              ? "微课卡先解释“一句话、因果链、条件和易混点”，再用排序和图示题检查你是否真的看懂了。"
              : isChapter
              ? "选择一章，在两种选择题和主动回忆之间轮换；完成后再决定继续本章，还是顺着下一章推进。"
              : "每轮 8 题，优先回到薄弱概念；下一次换一种问法。选择题负责识别，主动回忆负责真正掌握。"
          }</p>
          <div class="hero-note">
            <span>${activeCount} / ${CONCEPTS.length} 个概念已接触</span>
            <span>${stableCount} 个概念接近稳固</span>
            <span>${dueCount} 个概念已到复习时间</span>
          </div>
        </div>
        <div class="mastery-orbit" aria-label="总体掌握度 ${percent}%">
          <div class="mastery-ring" style="--progress:${percent * 3.6}deg">
            <div class="mastery-ring-copy">
              <strong>${percent}%</strong>
              <span>总体掌握度</span>
            </div>
          </div>
        </div>
      </section>
      ${renderModeSwitch(activeMode, session)}
      ${
        isWorkshop
          ? renderWorkshopDashboard()
          : isChapter
            ? renderChapterDashboard(session)
            : renderMixedDashboard(session, activeCount, stableCount)
      }
    </div>
  `;
}

function renderErrorClassification(answer) {
  if (!answer) return "";
  if (answer.assistedCorrect) return "";
  const effectiveQuality =
    answer.assistedCorrect ? 0.5 : answer.quality;
  if (effectiveQuality >= 1) return "";
  return `
    <div class="error-classify">
      <strong>${answer.errorType ? "已记录错因" : "这次更像是卡在哪一步？"}</strong>
      <div class="error-type-row">
        ${ERROR_TYPES.map(
          ([id, label]) => `
            <button
              class="error-type ${answer.errorType === id ? "selected" : ""}"
              type="button"
              data-action="set-error-type"
              data-error-type="${id}"
            >${label}</button>
          `,
        ).join("")}
      </div>
    </div>
  `;
}

function renderHintPanel(concept, session, answered) {
  const level = Number(session.hintLevel || 0);
  if (!level || answered) return "";
  const lesson = LESSONS[concept.id];
  const hints = [
    `先抓关键词：${lesson.terms.join("、")}。`,
    `按因果链想：${lesson.chain.join(" → ")}。`,
    `把它压成一句话：${concept.memory}`,
  ];
  return `
    <div class="hint-stack" aria-live="polite">
      ${hints
        .slice(0, level)
        .map(
          (hint, index) =>
            `<div class="hint-line"><span>提示 ${index + 1}</span><p>${hint}</p></div>`,
        )
        .join("")}
      <div class="hint-actions">
        ${
          level < 3
            ? `<button class="button button-secondary" type="button" data-action="request-hint">再给一点提示（${level + 1}/3）</button>`
            : `<span class="text-small">已经给出全部提示；借助提示答对会记为“需要继续独立回忆”。</span>`
        }
      </div>
    </div>
  `;
}

function renderChoiceQuestion(question, answer, index, concept, session) {
  const answered = Boolean(answer);
  const options = question.options
    .map((option, optionIndex) => {
      let className = "choice";
      let mark = "";
      if (answered) {
        if (optionIndex === question.answer) {
          className += " correct";
          mark = "✓";
        } else if (optionIndex === answer.selected) {
          className += " wrong";
          mark = "×";
        } else {
          className += " muted";
        }
      }
      return `
        <button
          class="${className}"
          type="button"
          data-choice="${optionIndex}"
          ${answered ? "disabled" : ""}
        >
          <span class="choice-key">${optionIndex + 1}</span>
          <span class="choice-text">${option}</span>
          <span class="choice-mark" aria-hidden="true">${mark}</span>
        </button>
      `;
    })
    .join("");

  let feedback = "";
  if (answered) {
    const correct = answer.quality >= 1;
    const title = answer.assistedCorrect
      ? "借助提示选对了，但还要独立回忆一次"
      : correct
        ? "这题接上了"
        : "这里需要重新连接因果";
    feedback = `
      <div class="feedback ${correct ? "correct-feedback" : "wrong-feedback"}" role="status">
        <span class="feedback-icon" aria-hidden="true">${correct ? "✓" : "×"}</span>
        <div>
          <strong>${title}</strong>
          <p>${question.explanation}</p>
          <p class="confusion-note"><b>易混提醒：</b>${CONFUSION_NOTES[concept.id]}</p>
        </div>
      </div>
    `;
  }

  return `
    ${renderHintPanel(concept, session, answered)}
    <div class="choices" aria-label="请选择一个答案">${options}</div>
    ${feedback}
    ${renderErrorClassification(answer)}
    ${
      answered
        ? `
          <div class="question-actions">
            <span class="keyboard-hint"><span class="kbd">Enter</span> 继续下一题</span>
            <button class="button button-primary" type="button" data-action="next">
              ${index + 1 === state.activeSession.items.length ? "查看本轮结果" : "下一题"}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        `
        : `
          <div class="question-actions">
            <span class="keyboard-hint">可按 <span class="kbd">1</span> 到 <span class="kbd">4</span> 作答</span>
            ${
              Number(session.hintLevel || 0) === 0 && !answered
                ? `<button class="button button-secondary" type="button" data-action="request-hint">不会，给我一点提示</button>`
                : ""
            }
          </div>
        `
    }
  `;
}

function renderRecallQuestion(question, answer, concept, session) {
  const answered = Boolean(answer);
  const revealed = session.recallRevealed;
  const draft = Array.isArray(session.recallDraft)
    ? session.recallDraft
    : ["", "", "", ""];
  const prompts = [
    ["是什么", "用一句人话说清核心意思"],
    ["为什么", "写出因果链、机制或关键区别"],
    ["条件与限制", "写下成立条件、容易混淆处或例外"],
    ["地震学意义", "说明能测什么、不能测什么，或怎样应用"],
  ];

  let reference = "";
  if (revealed || answered) {
    reference = `
      <div class="reference">
        <strong>参考回忆线索</strong>
        <p>${question.reference}</p>
        <div class="keyword-row" aria-label="关键词">
          ${question.keywords.map((keyword) => `<span class="keyword">${keyword}</span>`).join("")}
        </div>
        <div class="recall-checklist" aria-label="四格自检">
          <span>定义</span><span>因果机制</span><span>条件限制</span><span>地震学意义</span>
        </div>
      </div>
    `;
  }

  let feedback = "";
  if (answered) {
    const tone =
      answer.quality >= 1
        ? "correct-feedback"
        : answer.quality > 0
          ? "partial-feedback"
          : "wrong-feedback";
    const message = answer.assistedCorrect
      ? "借助提示想起：暂不增加掌握度，稍后还要独立回忆一次。"
      : answer.quality >= 1
        ? "独立答完整：后续会间隔更久再检查。"
        : answer.quality > 0
          ? "想起一部分：保留当前掌握度，稍后会回到这个机制。"
          : "暂时没想起来：下一次会用更基础的问法重新搭桥。";
    feedback = `
      <div class="feedback ${tone}" role="status">
        <span class="feedback-icon" aria-hidden="true">${
          answer.quality >= 1 ? "✓" : answer.quality > 0 ? "~" : "×"
        }</span>
        <div>
          <strong>${message}</strong>
          <p>请对照四格，把参考内容压缩成“定义 → 机制 → 条件 → 意义”。</p>
          <p class="confusion-note"><b>易混提醒：</b>${CONFUSION_NOTES[concept.id]}</p>
        </div>
      </div>
    `;
  }

  let controls = "";
  if (answered) {
    controls = `
      <div class="question-actions">
        <span class="keyboard-hint"><span class="kbd">Enter</span> 继续下一题</span>
        <button class="button button-primary" type="button" data-action="next">
          ${
            session.currentIndex + 1 === session.items.length
              ? "查看本轮结果"
              : "下一题"
          }
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    `;
  } else if (revealed) {
    controls = `
      <div class="self-grade" aria-label="按真实回忆情况自评">
        <button class="grade-button" type="button" data-quality="0">
          <strong>没想起来</strong><span>先回到概念本身</span>
        </button>
        <button class="grade-button" type="button" data-quality="0.5">
          <strong>想起一部分</strong><span>有线索但还不完整</span>
        </button>
        <button class="grade-button" type="button" data-quality="1">
          <strong>基本完整答出</strong><span>机制、条件与意义都有</span>
        </button>
      </div>
    `;
  } else {
    controls = `
      <div class="recall-actions">
        <span class="keyboard-hint">先填你能想起来的格子；空着也没关系。</span>
        <div class="recall-action-buttons">
          ${
            Number(session.hintLevel || 0) === 0
              ? `<button class="button button-secondary" type="button" data-action="request-hint">不会，给我一点提示</button>`
              : ""
          }
          <button class="button button-primary" type="button" data-action="reveal">
            查看完整参考
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              <circle cx="12" cy="12" r="2.5" stroke="currentColor" stroke-width="1.8"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  const content = answered
    ? `${reference}${feedback}${renderErrorClassification(answer)}${controls}`
    : revealed
      ? `${reference}${controls}`
      : `${renderHintPanel(concept, session, answered)}${controls}`;

  return `
    <div class="structured-recall">
      ${prompts
        .map(
          ([label, placeholder], index) => `
            <label class="recall-grid-item">
              <span><b>${index + 1}</b>${label}</span>
              <textarea
                class="recall-input"
                data-recall-box="${index}"
                rows="3"
                placeholder="${placeholder}"
                ${answered || revealed ? "disabled" : ""}
              >${escapeHtml(draft[index] || "")}</textarea>
            </label>
          `,
        )
        .join("")}
    </div>
    ${content}
  `;
}

function renderQuizIntro(concept, session) {
  const lesson = LESSONS[concept.id];
  return `
    <div class="quiz-view">
      ${renderTopbar("quiz")}
      <main class="quiz-shell">
        <div class="quiz-top">
          <div class="quiz-round-title">
            <strong>先学一分钟 · ${concept.label}</strong>
            <span>第一次接触，先搭桥再检查</span>
          </div>
          <span class="quiz-progress-label">${session.currentIndex + 1} / ${session.items.length}</span>
        </div>
        <article class="question-card lesson-intro-card">
          <div class="question-meta">
            <span class="topic-chip">第一次学习</span>
            <span class="question-kind">${MODULE_BY_ID.get(concept.module).name}</span>
          </div>
          <h1>${concept.label}</h1>
          <p class="lesson-intro-line">${concept.memory}</p>
          <div class="lesson-chain">
            ${lesson.chain
              .map(
                (step, index) =>
                  `<span><b>${index + 1}</b>${step}</span>`,
              )
              .join('<i aria-hidden="true">→</i>')}
          </div>
          <div class="lesson-terms">
            ${lesson.terms.map((term) => `<span class="keyword">${term}</span>`).join("")}
          </div>
          <div class="lesson-note">
            <strong>最容易混淆</strong>
            <p>${lesson.pitfall}</p>
          </div>
          <div class="lesson-note">
            <strong>用一个画面记住</strong>
            <p>${lesson.example}</p>
          </div>
          <div class="question-actions">
            <span class="keyboard-hint">先合上答案，接下来再用问题检查自己。</span>
            <button class="button button-primary" type="button" data-action="dismiss-intro">
              看完了，开始检查
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </article>
      </main>
    </div>
  `;
}

function renderQuiz() {
  const session = state.activeSession;
  if (!session) {
    renderHome();
    return;
  }
  const { item, concept, question } = getCurrentQuestion(session);
  const answer = session.answers[session.currentIndex];
  const progress = state.concepts[item.conceptId];
  const progressPercent = Math.round(
    ((session.currentIndex + 1) / session.items.length) * 100,
  );
  const kindLabel =
    question.kind === "recall" ? "主动回忆" : "概念辨认";
  const isChapterSession = session.mode === "chapter";
  const quizTitle = isChapterSession
    ? `第 ${chapterNumber(session.chapterId)} 章 · ${chapterName(session.chapterId)}`
    : `智能混合 · 第 ${session.roundNumber} 轮`;
  const quizSubtitle = isChapterSession
    ? `本章第 ${session.roundNumber} 轮 · 共 ${session.items.length} 题`
    : `${roundTheme(session.roundNumber).kicker} · 共 ${session.items.length} 题`;
  const masteryText = progress.seen
    ? `掌握度 ${progress.mastery}/${MASTERY_MAX}`
    : "首次建立";
  const needsIntro =
    progress.seen === 0 &&
    !answer &&
    !session.shownLearnCards.includes(item.conceptId);

  if (needsIntro) {
    app.innerHTML = renderQuizIntro(concept, session);
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  let questionBody;
  if (question.kind === "choice") {
    questionBody = renderChoiceQuestion(
      question,
      answer,
      session.currentIndex,
      concept,
      session,
    );
  } else {
    questionBody = renderRecallQuestion(
      question,
      answer,
      concept,
      session,
    );
  }

  app.innerHTML = `
    <div class="quiz-view">
      ${renderTopbar("quiz")}
      <main class="quiz-shell">
        <div class="quiz-top">
          <div class="quiz-round-title">
            <strong>${quizTitle}</strong>
            <span>${quizSubtitle}</span>
          </div>
          <span class="quiz-progress-label">${session.currentIndex + 1} / ${session.items.length}</span>
        </div>
        <div
          class="quiz-progress"
          role="progressbar"
          aria-label="本轮进度"
          aria-valuemin="0"
          aria-valuemax="${session.items.length}"
          aria-valuenow="${session.currentIndex + 1}"
        >
          <span style="width:${progressPercent}%"></span>
        </div>
        <article class="question-card" data-question-kind="${question.kind}">
          <div class="question-meta">
            <span class="topic-chip">${MODULE_BY_ID.get(concept.module).name}</span>
            <span class="question-kind">${kindLabel} · ${masteryText}</span>
          </div>
          <h1>
            ${question.prompt}
            <span class="question-term">${concept.label}</span>
          </h1>
          ${questionBody}
        </article>
      </main>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderSummary() {
  const summary = lastSummary;
  if (!summary) {
    renderHome();
    return;
  }
  const accurateCount = summary.score;
  const isChapterSummary = summary.mode === "chapter";
  const title =
    summary.percent >= 88
      ? "这一轮，概念已经接得很稳"
      : summary.percent >= 62
        ? "主线已经形成，还差几处加固"
        : "别急着重看，先让薄弱点换一种问法";
  const lead =
    summary.percent >= 88
      ? "多数概念能从记忆中主动取回。下一轮会把它们放到新的情境里，检查是否真正迁移。"
      : summary.percent >= 62
        ? "你已经能想起主要因果链，余下的概念会优先进入下一轮，并避开刚做过的原题。"
        : "错题已经记录为薄弱点。下一轮会从更基础的概念辨认和因果判断重新搭桥。";

  const reviewItems = summary.missed.length
    ? summary.missed
        .map((id) => {
          const concept = CONCEPT_BY_ID.get(id);
          return `
            <div class="review-item">
              <strong>${concept.label}</strong>
              <p>${concept.memory}</p>
            </div>
          `;
        })
        .join("")
    : `
      <div class="review-item">
        <strong>本轮没有未掌握概念</strong>
        <p>下一步不是机械重复原题，而是在后续轮次用回忆与场景题检查稳定性。</p>
      </div>
    `;

  const nextMixedRound = state.mixedRounds + 1;
  const nextChapterRound = isChapterSummary
    ? (state.chapterRounds[summary.chapterId] || 0) + 1
    : null;
  const currentChapterIndex = isChapterSummary
    ? chapterNumber(summary.chapterId)
    : 0;
  const nextChapterModule = isChapterSummary
    ? MODULES[currentChapterIndex] || null
    : null;
  app.innerHTML = `
    <div class="summary-view">
      ${renderTopbar("summary")}
      <main>
        <section class="summary-card">
          <div class="summary-top">
            <div>
              <p class="eyebrow">${
                isChapterSummary
                  ? `Chapter ${currentChapterIndex} · Round ${summary.round} complete`
                  : `Mixed round ${summary.round} complete`
              }</p>
              <h1>${title}</h1>
              <p class="summary-lead">${lead}</p>
            </div>
            <div class="score-dial" style="--score:${summary.percent * 3.6}deg" aria-label="本轮完整回忆率 ${summary.percent}%">
              <div><strong>${summary.percent}%</strong><span>完整回忆</span></div>
            </div>
          </div>
          <div class="summary-stats">
            <div class="summary-stat"><span>本轮题数</span><strong>${summary.maxScore} 题</strong></div>
            <div class="summary-stat"><span>完整答出</span><strong>${accurateCount} 个</strong></div>
            <div class="summary-stat">
              <span>${isChapterSummary ? "下一次本章练习" : "下一轮"}</span>
              <strong>${
                isChapterSummary
                  ? `本章第 ${nextChapterRound} 轮`
                  : `Round ${nextMixedRound}`
              }</strong>
            </div>
          </div>
        </section>

        <section class="summary-review">
          <h2>下一轮重点</h2>
          <p>未完整答出的概念会优先回访；答对的概念也会按间隔安排下一次不同问法。</p>
          <div class="review-list">${reviewItems}</div>
        </section>

        <div class="summary-actions">
          ${
            isChapterSummary
              ? `
                <button
                  class="button button-secondary"
                  type="button"
                  data-action="${nextChapterModule ? "start" : "home"}"
                  ${nextChapterModule ? `data-chapter="${nextChapterModule.id}"` : ""}
                >
                  ${
                    nextChapterModule
                      ? `进入第 ${currentChapterIndex + 1} 章 · ${nextChapterModule.name}`
                      : "返回章节列表"
                  }
                </button>
                <button
                  class="button button-primary"
                  type="button"
                  data-action="start"
                  data-chapter="${summary.chapterId}"
                >
                  继续巩固本章第 ${nextChapterRound} 轮
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              `
              : `
                <button class="button button-secondary" type="button" data-action="home">返回学习台</button>
                <button class="button button-primary" type="button" data-action="start">
                  进入第 ${nextMixedRound} 轮
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h13M14 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              `
          }
        </div>
      </main>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function nextQuestion() {
  const session = state.activeSession;
  if (!session) return;
  if (!session.answers[session.currentIndex]) return;
  if (session.currentIndex + 1 >= session.items.length) {
    finishRound();
    return;
  }
  session.currentIndex += 1;
  session.recallDraft = ["", "", "", ""];
  session.recallRevealed = false;
  session.hintLevel = 0;
  saveState();
  renderQuiz();
}

function resetProgress() {
  const confirmed = window.confirm(
    "确定要清除全部练习进度吗？这会删除轮次、掌握度和错题记录，且无法恢复。",
  );
  if (!confirmed) return;
  state = freshState();
  lastSummary = null;
  saveState();
  renderHome();
  showToast("练习进度已清除");
}

async function handleAuthSubmit(event) {
  const form = event.target.closest("[data-auth-form]");
  if (!form) return;
  event.preventDefault();
  const mode = form.dataset.authForm;
  const formData = new FormData(form);
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(
    formData.get("confirmPassword") || "",
  );
  authView.lastEmail = email || authView.lastEmail || "";
  authView.message = "";
  authView.messageTone = "neutral";

  if (
    (mode === "register" || mode === "reset") &&
    password !== confirmPassword
  ) {
    authView.message = "两次输入的密码不一致。";
    authView.messageTone = "error";
    renderAuthScreen();
    return;
  }

  authView.busy = true;
  renderAuthScreen();
  try {
    if (mode === "login") {
      const { data, error } = await window.SeismicCloud.signIn(
        email,
        password,
      );
      if (error) throw error;
      authView.busy = false;
      if (
        data.session?.user &&
        (!cloudUser || cloudUser.id !== data.session.user.id)
      ) {
        await enterAccount(data.session.user, "SIGNED_IN");
      }
      return;
    }

    if (mode === "register") {
      const { data, error } = await window.SeismicCloud.signUp(
        email,
        password,
      );
      if (error) throw error;
      authView.busy = false;
      if (data.session?.user) {
        await enterAccount(data.session.user, "SIGNED_IN");
      } else {
        authView.mode = "login";
        authView.message =
          "注册邮件已发送。请打开邮箱中的确认链接，确认后会自动回到本页并合并本机进度。";
        authView.messageTone = "success";
        renderAuthScreen();
      }
      return;
    }

    if (mode === "forgot") {
      const { error } =
        await window.SeismicCloud.requestPasswordReset(email);
      if (error) throw error;
      authView.busy = false;
      authView.mode = "login";
      authView.message =
        "如果该邮箱已注册，重置邮件会在片刻后发出。请检查收件箱和垃圾邮件。";
      authView.messageTone = "success";
      renderAuthScreen();
      return;
    }

    if (mode === "reset") {
      const { error } =
        await window.SeismicCloud.updatePassword(password);
      if (error) throw error;
      const sessionResult = await window.SeismicCloud.getSession();
      authView.busy = false;
      if (sessionResult.data?.session?.user) {
        await enterAccount(
          sessionResult.data.session.user,
          "PASSWORD_RECOVERY",
        );
      } else {
        authView.mode = "login";
        authView.message = "新密码已保存，请重新登录。";
        authView.messageTone = "success";
        renderAuthScreen();
      }
    }
  } catch (error) {
    console.error("Authentication action failed:", error);
    authView.busy = false;
    authView.message = authErrorMessage(error);
    authView.messageTone = "error";
    renderAuthScreen();
  }
}

async function handleLogout() {
  await flushCloudSave();
  window.clearTimeout(cloudSaveTimer);
  window.clearTimeout(cloudRetryTimer);
  stopCloudSubscriptions();
  try {
    await window.SeismicCloud.signOut();
  } catch (error) {
    console.error("Unable to sign out:", error);
  }
  cloudUser = null;
  cloudRevision = 0;
  authView = {
    mode: "login",
    busy: false,
    message: "你已安全退出当前账号。本机进度会保留，重新登录后继续同步。",
    messageTone: "success",
    lastEmail: authView.lastEmail || "",
  };
  renderAuthScreen();
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;

  if (button.dataset.choice !== undefined) {
    const session = state.activeSession;
    if (!session || session.answers[session.currentIndex]) return;
    const { question } = getCurrentQuestion(session);
    const selected = Number(button.dataset.choice);
    if (!Number.isInteger(selected)) return;
    recordAnswer(selected === question.answer ? 1 : 0, { selected });
    return;
  }

  if (button.dataset.quality !== undefined) {
    const session = state.activeSession;
    if (!session || session.answers[session.currentIndex]) return;
    const quality = Number(button.dataset.quality);
    recordAnswer(Number.isFinite(quality) ? quality : 0, {
      recall: true,
    });
    return;
  }

  const action = button.dataset.action;
  if (!action) return;
  if (action === "start") {
    startRound(button.dataset.chapter || null);
  } else if (action === "resume") {
    renderQuiz();
  } else if (action === "home") {
    renderHome();
  } else if (action === "set-mode") {
    if (state.activeSession) return;
    state.preferredMode = ["chapter", "workshop"].includes(
      button.dataset.mode,
    )
      ? button.dataset.mode
      : "mixed";
    saveState();
    renderHome();
  } else if (action === "reset") {
    resetProgress();
  } else if (action === "dismiss-intro") {
    const session = state.activeSession;
    if (!session) return;
    const item = session.items[session.currentIndex];
    if (!session.shownLearnCards.includes(item.conceptId)) {
      session.shownLearnCards.push(item.conceptId);
    }
    saveState();
    renderQuiz();
  } else if (action === "request-hint") {
    const session = state.activeSession;
    if (!session || session.answers[session.currentIndex]) return;
    session.hintLevel = Math.min(3, Number(session.hintLevel || 0) + 1);
    saveState();
    renderQuiz();
  } else if (action === "reveal") {
    const session = state.activeSession;
    if (!session) return;
    session.recallDraft = [
      ...app.querySelectorAll("[data-recall-box]"),
    ].map((input) => input.value);
    session.recallRevealed = true;
    saveState();
    renderQuiz();
  } else if (action === "set-error-type") {
    const session = state.activeSession;
    if (!session) return;
    const answer = session.answers[session.currentIndex];
    if (!answer || answer.quality >= 1 || answer.assistedCorrect) return;
    const item = session.items[session.currentIndex];
    const progress = state.concepts[item.conceptId];
    const newType = button.dataset.errorType;
    if (!ERROR_TYPES.some(([id]) => id === newType)) return;
    progress.errorCounts ||= {};
    if (answer.errorType) {
      progress.errorCounts[answer.errorType] = Math.max(
        0,
        (progress.errorCounts[answer.errorType] || 0) - 1,
      );
    }
    answer.errorType = newType;
    progress.errorCounts[newType] =
      (progress.errorCounts[newType] || 0) + 1;
    saveState();
    const previousScroll = window.scrollY;
    renderQuiz();
    window.scrollTo({ top: previousScroll, behavior: "auto" });
  } else if (action === "toggle-lesson") {
    openLessonId =
      openLessonId === button.dataset.concept
        ? null
        : button.dataset.concept;
    renderHome();
  } else if (action === "open-order") {
    activeOrderChallenge = button.dataset.challenge;
    orderSelection = [];
    orderResult = null;
    renderHome();
  } else if (action === "order-token") {
    if (!activeOrderChallenge || orderResult) return;
    const index = Number(button.dataset.index);
    if (!Number.isInteger(index) || orderSelection.includes(index)) return;
    orderSelection.push(index);
    const length = LESSONS[activeOrderChallenge].chain.length;
    if (orderSelection.length === length) {
      orderResult = orderSelection.every(
        (selected, position) => selected === position,
      )
        ? "correct"
        : "wrong";
    }
    renderHome();
  } else if (action === "answer-visual") {
    visualAnswers[button.dataset.challenge] = Number(
      button.dataset.option,
    );
    renderHome();
  } else if (action === "auth-mode") {
    authView.mode = button.dataset.authMode;
    authView.busy = false;
    authView.message = "";
    authView.messageTone = "neutral";
    renderAuthScreen();
  } else if (action === "reload-page") {
    window.location.reload();
  } else if (action === "logout") {
    handleLogout();
  } else if (action === "retry-sync") {
    retryCloudSync();
  } else if (action === "next") {
    nextQuestion();
  }
});

app.addEventListener("input", (event) => {
  if (!event.target.matches("[data-recall-box]")) return;
  const session = state.activeSession;
  if (!session) return;
  if (!Array.isArray(session.recallDraft)) {
    session.recallDraft = ["", "", "", ""];
  }
  session.recallDraft[Number(event.target.dataset.recallBox)] =
    event.target.value;
});

app.addEventListener("submit", handleAuthSubmit);

window.addEventListener("online", () => {
  if (cloudUser) {
    setCloudStatus("saving", "网络已恢复，正在补齐云端保存。");
    scheduleCloudSave();
    pullCloudProgress();
  }
});

window.addEventListener("offline", () => {
  if (cloudUser) {
    setCloudStatus("offline", "当前没有网络，进度会保留在本机，联网后继续保存。");
  }
});

window.addEventListener("focus", () => {
  if (cloudUser && document.visibilityState === "visible") {
    pullCloudProgress();
  }
});

document.addEventListener("visibilitychange", () => {
  if (
    cloudUser &&
    document.visibilityState === "visible"
  ) {
    pullCloudProgress();
  }
});

document.addEventListener("keydown", (event) => {
  const session = state.activeSession;
  if (!session || !app.querySelector(".quiz-view")) return;
  if (app.querySelector(".lesson-intro-card")) return;
  const { question } = getCurrentQuestion(session);
  const answered = Boolean(session.answers[session.currentIndex]);

  if (
    question.kind === "choice" &&
    !answered &&
    /^[1-4]$/.test(event.key)
  ) {
    const optionCount = question.options.length;
    const selected = Number(event.key) - 1;
    if (selected < optionCount) {
      event.preventDefault();
      recordAnswer(selected === question.answer ? 1 : 0, { selected });
    }
    return;
  }

  if (
    answered &&
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.isComposing
  ) {
    event.preventDefault();
    nextQuestion();
  }
});

window.addEventListener("hashchange", () => {
  if (window.location.hash === "#home") {
    renderHome();
  }
});

bootApplication();
