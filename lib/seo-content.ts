import type { Locale } from '@/lib/i18n';

export type LandingContent = {
  slug: string; title: string; h1: string; description: string; eyebrow: string;
  intro: string; benefits: { title: string; text: string }[]; deliverables: string[];
  faqs: { question: string; answer: string }[]; cta: string; serviceType: string;
  capabilities?: { title: string; text: string }[];
  capabilitiesEyebrow?: string;
  capabilitiesTitle?: string;
};

export const aiLandingPages: LandingContent[] = [
  {
    slug: "desenvolvimento-de-sistemas-de-ia", title: "Desenvolvimento de sistemas de IA", h1: "Sistemas de IA construídos para a realidade da sua empresa", eyebrow: "Engenharia de IA", description: "Desenvolvimento de sistemas de inteligência artificial personalizados, integrados aos dados e processos da empresa, com foco em segurança, operação e resultado.", intro: "Transformamos ideias e necessidades de negócio em sistemas de IA que funcionam em produção. Da descoberta do caso de uso à arquitetura, do piloto à operação contínua, conectamos modelos, dados, agentes e sistemas existentes com critérios claros de qualidade, segurança e governança.", benefits: [{ title: "Aderência ao negócio", text: "Solução desenhada em torno de processos, regras, usuários e indicadores específicos." }, { title: "Integração com sistemas", text: "Arquitetura que considera APIs, aplicações corporativas, fontes de dados e permissões." }, { title: "Pronta para evoluir", text: "Avaliação de qualidade, observabilidade, segurança e melhoria contínua desde o desenho." }], capabilities: [{ title: "Aplicações com IA integrada", text: "Sistemas que combinam interfaces, regras de negócio e modelos de IA (generativos, classificação, busca semântica) em um produto coerente e usável." }, { title: "Portais de conhecimento inteligentes", text: "Portais e buscas baseadas em RAG que conectam colaboradores a documentos, manuais e bases internas, com contexto, permissões e atualização controlada." }, { title: "Arquitetura de sistemas de IA", text: "Desenho de arquitetura escalável: orquestração de modelos, pipelines de dados, cache, observabilidade, fallbacks e limites de autonomia." }, { title: "Integração de IA com sistemas corporativos", text: "Conexão de modelos e agentes a ERPs, CRMs e aplicações via APIs, com segurança, permissões mínimas e tratamento de dados." }, { title: "Avaliação de qualidade e governança de IA", text: "Critérios de avaliação, métricas, supervisão humana, limites de autonomia, auditoria e tratamento de dados sensíveis." }, { title: "Operação contínua de IA (MLOps)", text: "Monitoramento, reavaliação de qualidade, re-treinamento, gestão de versões de modelo e evolução contínua em produção." }], deliverables: ["Descoberta e definição do caso de uso", "Arquitetura técnica e avaliação de dados", "Protótipo ou piloto com critérios de sucesso", "Integração, testes e plano de operação", "Avaliação de qualidade, métricas e governança de IA", "Operação contínua, monitoramento e evolução (MLOps)"], faqs: [{ question: "Que tipo de sistema de IA a UNIDAX pode desenvolver?", answer: "A solução depende do problema: busca inteligente em conhecimento corporativo, classificação e extração de informações, apoio à decisão, automação de etapas e aplicações com modelos generativos são exemplos possíveis." }, { question: "É possível integrar IA aos sistemas existentes?", answer: "Sim. A integração é avaliada caso a caso, considerando APIs, segurança, permissões, qualidade dos dados e impacto no processo atual." }, { question: "Como controlar qualidade e risco?", answer: "Definimos critérios de avaliação, limites de autonomia, supervisão humana quando necessária, tratamento de dados e monitoramento adequados ao caso de uso." }, { question: "Quanto tempo leva para colocar um sistema de IA em produção?", answer: "Depende do escopo, da maturidade dos dados e da complexidade da integração. Um piloto com caso de uso bem definido pode avançar em poucas semanas, enquanto sistemas com integração ampla, governança e validação de qualidade demandam mais tempo. O cronograma é definido após a descoberta, com critérios claros para cada etapa." }, { question: "O que acontece depois que o sistema de IA entra em operação?", answer: "A operação contínua envolve monitoramento de qualidade, reavaliação periódica de resultados, re-treinamento quando necessário e gestão de versões de modelo. Acompanhamos indicadores de desempenho, dados de entrada e saída e evolução contínua para manter o sistema confiável e alinhado ao negócio." }, { question: "A UNIDAX trabalha com modelos open source e proprietários?", answer: "Sim. Trabalhamos com modelos open source e proprietários. A seleção considera o caso de uso, custo, privacidade dos dados, requisitos de governança e a necessidade de operação local ou em nuvem." }], cta: "Avaliar um sistema de IA", serviceType: "CustomSoftwareDevelopment" },
  {
    slug: "consultoria-estrategica-em-ia", title: "Consultoria estratégica em IA", h1: "Um roadmap de IA ligado às prioridades do negócio", eyebrow: "Estratégia e transformação", description: "Consultoria em inteligência artificial para identificar oportunidades, priorizar casos de uso e planejar uma adoção viável, segura e orientada a resultados.", intro: "Antes de escolher modelos ou plataformas, é preciso entender onde a IA pode gerar valor. Ajudamos a avaliar processos, dados, riscos, capacidade de execução e impacto esperado para construir um plano realista de transformação.", benefits: [{ title: "Prioridades claras", text: "Compare oportunidades por valor potencial, viabilidade, risco, dependências e tempo para aprender." }, { title: "Menos investimento às cegas", text: "Valide hipóteses antes de comprometer recursos em iniciativas de maior escala." }, { title: "Adoção responsável", text: "Considere governança, segurança, privacidade, pessoas e operação desde o início." }], deliverables: ["Entrevistas e diagnóstico de oportunidades", "Matriz de priorização de casos de uso", "Avaliação inicial de dados, riscos e dependências", "Roadmap com próximos passos e critérios de sucesso"], faqs: [{ question: "Por onde uma empresa deve começar com IA?", answer: "Comece por problemas concretos, frequentes e mensuráveis. Avalie o processo, o impacto esperado, os dados disponíveis e os riscos antes de selecionar a tecnologia." }, { question: "A consultoria exige que já exista uma plataforma de IA?", answer: "Não. A avaliação deve ser independente da plataforma e pode recomendar aproveitar recursos existentes, realizar um piloto ou adiar a iniciativa se as condições ainda não forem adequadas." }, { question: "O que é entregue ao final?", answer: "O escopo é combinado no início e pode incluir diagnóstico, oportunidades priorizadas, análise de viabilidade e um roadmap de execução com critérios de validação." }], cta: "Mapear oportunidades de IA", serviceType: "ProfessionalService" },
  {
    slug: "agentes-de-ia-para-empresas", title: "Agentes de IA para empresas", h1: "Agentes de IA conectados aos processos e sistemas da empresa", eyebrow: "Agentes e automação inteligente", description: "Planejamento e implementação de agentes de IA para consultar conhecimento, apoiar tarefas e interagir com sistemas empresariais sob regras definidas.", intro: "Agentes empresariais precisam de mais do que uma boa conversa: precisam de contexto confiável, ferramentas controladas, permissões adequadas e limites claros de execução. Projetamos experiências que atendem a fluxos reais de trabalho.", benefits: [{ title: "Conhecimento contextual", text: "Conecte o agente a fontes autorizadas e relevantes para a tarefa, com atenção a acesso e atualização." }, { title: "Ações sob controle", text: "Defina ferramentas permitidas, regras de negócio, aprovação humana e limites de autonomia." }, { title: "Operação observável", text: "Planeje avaliação, registros, monitoramento e tratamento de falhas antes de escalar." }], deliverables: ["Mapeamento do fluxo e das tarefas elegíveis", "Desenho de ferramentas, fontes e permissões", "Protótipo de agente com cenários de avaliação", "Plano de implantação, monitoramento e evolução"], faqs: [{ question: "Qual é a diferença entre chatbot e agente de IA?", answer: "Um chatbot costuma se concentrar em responder em uma conversa. Um agente pode, dentro de limites definidos, consultar fontes, usar ferramentas e executar etapas de um fluxo. O grau de autonomia depende do risco e do desenho da solução." }, { question: "Agentes podem executar ações em sistemas corporativos?", answer: "Podem quando há integrações apropriadas, permissões mínimas necessárias, controles de segurança e critérios de aprovação compatíveis com o risco da ação." }, { question: "Como evitar respostas incorretas?", answer: "A arquitetura deve combinar fontes adequadas, testes com cenários reais, avaliação contínua, limites claros e encaminhamento para pessoas quando a confiança ou o contexto forem insuficientes." }], cta: "Desenhar um agente de IA", serviceType: "ProfessionalService" }
];

export const enterpriseLandingPages: LandingContent[] = [
  { slug: "erp-dynamics", title: "ERP e Microsoft Dynamics", h1: "Microsoft Dynamics 365: implementação, integração e evolução", eyebrow: "Consultoria ERP & Dynamics 365", description: "Consultoria e implementação de Microsoft Dynamics 365 para unificar CRM, ERP e operação — com atenção à integração de dados, continuidade do negócio e evolução sustentável.", intro: "O Microsoft Dynamics 365 reúne CRM e ERP em uma plataforma conectada — Vendas, Marketing, Serviço, Finanças, Comércio e Cadeia de Fornecedores operando com dados compartilhados e processos alinhados. A UNIDAX atua na implementação, integração e evolução dessas soluções com atenção ao contexto operacional, à qualidade dos dados e à continuidade do negócio em cada etapa.", benefits: [{ title: "Alinhamento entre negócio e plataforma", text: "Levantamos processos, regras e indicadores antes de configurar módulos — para que a solução apoie o trabalho real, não o contrário." }, { title: "Gestão de integração e dados", text: "Mapeamos dependências, fontes e qualidade de dados desde o início para reduzir retrabalho na migração e nas integrações com sistemas existentes." }, { title: "Continuidade operacional", text: "Planejamos go-live, treinamento e sustentação pós-implantação para que a operação mantenha estabilidade durante e após a transição." }], capabilitiesEyebrow: "Módulos Dynamics 365", capabilitiesTitle: "Uma plataforma conectada para toda a empresa.", capabilities: [{ title: "Dynamics 365 Sales", text: "Gerencie o ciclo de vendas com visibilidade de pipeline, histórico de relacionamento e dados atualizados — para que times comerciais atuem com contexto e consistência." }, { title: "Dynamics 365 Marketing", text: "Planeje e execute jornadas de comunicação conectadas ao CRM, com segmentação baseada em dados reais de clientes e integração direta ao pipeline de vendas." }, { title: "Dynamics 365 Customer Service", text: "Centralize atendimento, histórico de ocorrências e base de conhecimento para que equipes de serviço resolvam mais rápido e com menos esforço duplicado." }, { title: "Dynamics 365 Finance", text: "Automatize processos financeiros — contas a pagar, receber, contabilidade e conformidade — com visibilidade em tempo real e integração com as demais áreas do negócio." }, { title: "Dynamics 365 Commerce", text: "Unifique canais de venda, estoque e experiência do cliente em operações de varejo e distribuição, com dados compartilhados entre loja, online e back-office." }, { title: "Dynamics 365 Supply Chain", text: "Monitore e otimize planejamento, aquisição, estoque e logística com visibilidade de ponta a ponta e integração com parceiros e sistemas de manufatura." }], deliverables: ["Diagnóstico de processos e levantamento de requisitos", "Design de solução e arquitetura de integração", "Configuração e implementação dos módulos", "Migração e integração de dados", "Testes e validação com usuários-chave", "Go-live, treinamento e suporte à adoção", "Sustentação e evolução pós-implantação"], faqs: [{ question: "A UNIDAX atende ambientes Dynamics já implantados?", answer: "Sim. Trabalhamos tanto em novas implementações quanto em projetos de evolução, correção e reestruturação de ambientes Dynamics existentes. O ponto de partida é sempre um diagnóstico do estado atual — customizações, integrações, qualidade de dados e processos operacionais — antes de propor qualquer mudança." }, { question: "É possível integrar Dynamics 365 com IA e dados analíticos?", answer: "Sim. O Dynamics 365 integra nativamente com o ecossistema Microsoft — Power BI, Azure Synapse, Azure AI e Copilot Studio. Além disso, trabalhamos com integrações externas via API para conectar o Dynamics a modelos de IA e pipelines de dados construídos fora do ambiente Microsoft." }, { question: "Quanto tempo costuma levar uma implementação de Dynamics 365?", answer: "Varia conforme o escopo. Implementações focadas em um ou dois módulos costumam levar entre 3 e 6 meses. Projetos que cobrem múltiplos módulos, migrações de dados complexas ou integrações com sistemas legados podem se estender por 9 a 18 meses. Definimos cronogramas realistas no diagnóstico inicial, com base no escopo e nos recursos disponíveis do cliente." }, { question: "Como é feita a gestão de mudança e a adoção pelos usuários?", answer: "Incluímos gestão de mudança no escopo do projeto — não como atividade separada. Isso significa envolver usuários-chave desde o levantamento de requisitos, realizar validações funcionais antes do go-live e estruturar treinamentos por perfil de uso. O objetivo é que a equipe esteja preparada para operar o sistema antes da virada, reduzindo resistência e retrabalho." }, { question: "A UNIDAX tem relação com a Microsoft para licenciamento?", answer: "Somos parceiros Microsoft e podemos orientar sobre modelos de licenciamento do Dynamics 365. No entanto, a aquisição de licenças é feita diretamente pelo cliente ou por distribuidores autorizados — não revendemos licenças. Nossa atuação é na implementação, integração e evolução das soluções." }], cta: "Conversar sobre ERP e Dynamics", serviceType: "ProfessionalService" },
  { slug: "desenvolvimento-de-sistemas", title: "Desenvolvimento de sistemas sob medida", h1: "Software sob medida para processos que diferenciam sua empresa", eyebrow: "Engenharia de software", description: "Desenvolvimento de sistemas personalizados para necessidades empresariais, com foco em integração, usabilidade, segurança e evolução.", intro: "Quando ferramentas prontas não atendem ao processo, um sistema sob medida pode conectar etapas, reduzir trabalho manual e apoiar novas formas de operar. O escopo parte das necessidades dos usuários e das metas do negócio.", benefits: [{ title: "Aderência ao processo", text: "Construa a partir de regras e fluxos reais, evitando adaptações desnecessárias." }, { title: "Integração", text: "Considere aplicações existentes e fontes de dados desde a arquitetura." }, { title: "Manutenção planejada", text: "Priorize código sustentável, testes e documentação compatíveis com o projeto." }], deliverables: ["Descoberta e requisitos", "Protótipo de experiência e arquitetura", "Desenvolvimento iterativo e testes", "Documentação e plano de evolução"], faqs: [{ question: "Como é definido o escopo do sistema?", answer: "O escopo começa por objetivos, usuários, processos, integrações e restrições. As entregas são priorizadas e validadas em etapas para reduzir incerteza." }, { question: "O sistema pode integrar plataformas existentes?", answer: "Sim, quando houver interfaces e condições técnicas adequadas. Integrações, segurança e migração são avaliadas durante a descoberta." }], cta: "Avaliar um projeto de software", serviceType: "CustomSoftwareDevelopment" },
  { slug: "data-analytics", title: "Data & Analytics", h1: "Dados confiáveis para decisões melhores", eyebrow: "Dados e inteligência", description: "Serviços de dados e analytics para integrar fontes, melhorar a qualidade da informação e apoiar decisões empresariais.", intro: "Relatórios úteis dependem de dados acessíveis, consistentes e compreendidos no contexto do negócio. Ajudamos a conectar fontes e organizar a informação para que indicadores apoiem decisões e ações.", benefits: [{ title: "Consistência", text: "Identifique definições divergentes, lacunas e problemas de qualidade." }, { title: "Contexto de negócio", text: "Organize indicadores em torno de perguntas e decisões concretas." }, { title: "Base para IA", text: "Avalie governança, permissões e qualidade antes de ampliar o uso de IA." }], deliverables: ["Levantamento de fontes e indicadores", "Avaliação de qualidade e governança", "Modelagem e integração conforme escopo", "Painéis e documentação de métricas"], faqs: [{ question: "Preciso organizar os dados antes de adotar IA?", answer: "Nem todo projeto exige uma grande iniciativa de dados, mas é necessário avaliar qualidade, acesso, contexto e permissões para o caso de uso escolhido." }, { question: "É possível modernizar relatórios existentes?", answer: "Sim. O trabalho pode partir dos relatórios atuais, validando indicadores, fontes e necessidades de decisão." }], cta: "Avaliar meus dados", serviceType: "ProfessionalService" },
  { slug: "power-platform", title: "Microsoft Power Platform", h1: "Automação e aplicações conectadas ao trabalho real", eyebrow: "Power Platform", description: "Consultoria e desenvolvimento com Microsoft Power Platform para apoiar automação, aplicações e produtividade empresarial.", intro: "Power Platform pode acelerar soluções de negócio quando aplicada com governança, integração e entendimento dos processos. Ajudamos a identificar o que faz sentido automatizar e como manter a solução sustentável.", benefits: [{ title: "Automação com propósito", text: "Priorize fluxos repetitivos e mensuráveis, com regras e exceções compreendidas." }, { title: "Aplicações úteis", text: "Desenhe experiências de acordo com tarefas e necessidades dos usuários." }, { title: "Governança", text: "Considere ambientes, acessos, ciclo de vida e suporte desde o início." }], deliverables: ["Mapeamento de processos", "Proposta de automação ou aplicação", "Implementação e validação com usuários", "Orientação para governança e sustentação"], faqs: [{ question: "Todo processo pode ser automatizado?", answer: "Não. É importante avaliar volume, estabilidade das regras, exceções, impacto e custo de manutenção antes de automatizar." }, { question: "A Power Platform pode coexistir com IA?", answer: "Sim. A combinação depende do cenário, das integrações disponíveis e de requisitos de segurança e governança." }], cta: "Identificar automações", serviceType: "ProfessionalService" },
  { slug: "outsourcing-squads", title: "Outsourcing e squads de tecnologia", h1: "Capacidade técnica para acelerar projetos prioritários", eyebrow: "Outsourcing & Squads", description: "Profissionais e squads de tecnologia para apoiar projetos, evolução de sistemas e demandas de transformação empresarial.", intro: "Reforce sua capacidade de execução com profissionais alinhados às necessidades do projeto, à dinâmica da equipe e aos objetivos de entrega. O modelo é definido conforme escopo, competências e governança desejada.", benefits: [{ title: "Competências alinhadas", text: "Defina perfis e responsabilidades a partir das necessidades reais da iniciativa." }, { title: "Integração com a equipe", text: "Estabeleça rituais, comunicação e critérios de qualidade desde o início." }, { title: "Foco na entrega", text: "Acompanhe progresso e prioridades com transparência e alinhamento contínuo." }], deliverables: ["Entendimento da demanda e dos perfis", "Definição do modelo de alocação", "Integração à rotina e governança do projeto", "Acompanhamento conforme acordo de serviço"], faqs: [{ question: "É possível contratar profissionais ou uma squad?", answer: "O modelo pode ser avaliado de acordo com a demanda, o escopo, as competências necessárias e a forma de gestão do trabalho." }, { question: "Como garantir alinhamento com a equipe interna?", answer: "Responsabilidades, canais de comunicação, critérios de qualidade e rituais de acompanhamento devem ser definidos antes do início." }], cta: "Conversar sobre capacidade técnica", serviceType: "ProfessionalService" },
  { slug: "suporte-sustentacao", title: "Suporte e sustentação de sistemas", h1: "Continuidade e evolução para sistemas essenciais", eyebrow: "Suporte & Sustentação", description: "Suporte e sustentação de sistemas empresariais com foco em estabilidade, resolução de incidentes e evolução contínua.", intro: "Sistemas críticos exigem acompanhamento, tratamento consistente de incidentes e uma visão clara de prioridades. A atuação é definida considerando ambiente, criticidade, responsabilidades e níveis de serviço acordados.", benefits: [{ title: "Estabilidade operacional", text: "Organize o atendimento e a priorização conforme criticidade e impacto." }, { title: "Conhecimento preservado", text: "Documente ocorrências, soluções e dependências relevantes." }, { title: "Evolução contínua", text: "Use padrões de incidentes e demandas para orientar melhorias." }], deliverables: ["Levantamento de ambiente e responsabilidades", "Definição de canais e prioridades", "Rotina de atendimento conforme escopo", "Relatórios e recomendações de melhoria"], faqs: [{ question: "A sustentação pode ser adaptada ao ambiente existente?", answer: "Sim. O modelo deve considerar tecnologias, criticidade, horários, volume de demandas e responsabilidades acordadas." }, { question: "Suporte também pode incluir melhorias?", answer: "Pode, desde que o escopo diferencie incidentes, manutenção corretiva e evolutiva e estabeleça prioridades e capacidade." }], cta: "Avaliar suporte e sustentação", serviceType: "ProfessionalService" }
];

// ── English (en-US) arrays ────────────────────────────────────────────────────

// Task 3.1 — aiLandingPagesEn
export const aiLandingPagesEn: LandingContent[] = [
  {
    slug: "custom-ai-development",
    title: "Custom AI Development",
    h1: "AI systems built for how your business actually works",
    eyebrow: "AI Engineering",
    description: "Custom artificial intelligence systems integrated with your company's data and processes, designed for security, operability, and measurable results.",
    intro: "We turn business requirements into AI systems that run in production. From use-case discovery to architecture, from pilot to continuous operation, we connect models, data, agents, and existing systems with clear standards for quality, security, and governance.",
    benefits: [
      { title: "Business alignment", text: "Solution designed around your specific processes, rules, users, and KPIs." },
      { title: "Systems integration", text: "Architecture that accounts for APIs, enterprise applications, data sources, and permissions." },
      { title: "Built to evolve", text: "Quality evaluation, observability, security, and continuous improvement baked in from the design phase." },
    ],
    capabilities: [
      { title: "AI-integrated applications", text: "Systems that combine interfaces, business rules, and AI models (generative, classification, semantic search) into a coherent, usable product." },
      { title: "Intelligent knowledge portals", text: "RAG-based portals and search tools that connect employees to documents, manuals, and internal knowledge bases, with context, permissions, and controlled updates." },
      { title: "AI system architecture", text: "Scalable architecture design: model orchestration, data pipelines, caching, observability, fallbacks, and autonomy limits." },
      { title: "AI integration with enterprise systems", text: "Connecting models and agents to ERPs, CRMs, and applications via APIs, with security, least-privilege access, and proper data handling." },
      { title: "AI quality evaluation and governance", text: "Evaluation criteria, metrics, human oversight, autonomy limits, audit trails, and sensitive data handling." },
      { title: "Continuous AI operations (MLOps)", text: "Monitoring, quality re-evaluation, re-training, model version management, and ongoing improvement in production." },
    ],
    capabilitiesEyebrow: "Capabilities",
    capabilitiesTitle: "End-to-end AI engineering for your enterprise.",
    deliverables: [
      "Use-case discovery and definition",
      "Technical architecture and data assessment",
      "Prototype or pilot with success criteria",
      "Integration, testing, and operations plan",
      "Quality evaluation, metrics, and AI governance",
      "Continuous operations, monitoring, and evolution (MLOps)",
    ],
    faqs: [
      { question: "What kind of AI system can UNIDAX build?", answer: "The solution depends on the problem: intelligent search over corporate knowledge, information classification and extraction, decision support, process step automation, and generative AI applications are all possible examples." },
      { question: "Can AI be integrated with existing systems?", answer: "Yes. Integration is assessed case by case, considering APIs, security, permissions, data quality, and impact on the current process." },
      { question: "How is quality and risk controlled?", answer: "We define evaluation criteria, autonomy limits, human oversight where needed, data handling practices, and monitoring appropriate to the use case." },
      { question: "How long does it take to get an AI system into production?", answer: "It depends on scope, data maturity, and integration complexity. A pilot with a well-defined use case can move in a few weeks; systems with broad integration, governance, and quality validation requirements take longer. The timeline is set after discovery, with clear criteria for each phase." },
      { question: "What happens after the AI system goes live?", answer: "Continuous operations includes quality monitoring, periodic result re-evaluation, re-training when needed, and model version management. We track performance indicators, input/output data, and drive continuous improvement to keep the system reliable and aligned with the business." },
      { question: "Does UNIDAX work with both open-source and proprietary models?", answer: "Yes. We work with open-source and proprietary models. Selection considers the use case, cost, data privacy, governance requirements, and whether local or cloud operation is needed." },
    ],
    cta: "Assess an AI system",
    serviceType: "CustomSoftwareDevelopment",
  },
  {
    slug: "ai-strategy-consulting",
    title: "AI Strategy Consulting",
    h1: "An AI roadmap tied to your business priorities",
    eyebrow: "Strategy & Transformation",
    description: "AI consulting to identify opportunities, prioritize use cases, and plan an adoption path that is viable, secure, and results-oriented.",
    intro: "Before selecting models or platforms, you need to understand where AI can generate value. We help evaluate processes, data, risks, execution capacity, and expected impact to build a realistic transformation plan.",
    benefits: [
      { title: "Clear priorities", text: "Compare opportunities by potential value, feasibility, risk, dependencies, and time to learn." },
      { title: "Less blind investment", text: "Validate hypotheses before committing resources to larger-scale initiatives." },
      { title: "Responsible adoption", text: "Address governance, security, privacy, people, and operations from the start." },
    ],
    deliverables: [
      "Interviews and opportunity diagnostic",
      "Use-case prioritization matrix",
      "Initial data, risk, and dependency assessment",
      "Roadmap with next steps and success criteria",
    ],
    faqs: [
      { question: "Where should a company start with AI?", answer: "Start with concrete, frequent, and measurable problems. Assess the process, expected impact, available data, and risks before selecting technology." },
      { question: "Does the consulting require an existing AI platform?", answer: "No. The assessment should be platform-independent and may recommend using existing resources, running a pilot, or deferring the initiative if conditions are not yet right." },
      { question: "What is delivered at the end?", answer: "The scope is agreed upon at the outset and may include a diagnostic, prioritized opportunities, a feasibility analysis, and an execution roadmap with validation criteria." },
    ],
    cta: "Map AI opportunities",
    serviceType: "ProfessionalService",
  },
  {
    slug: "enterprise-ai-agents",
    title: "Enterprise AI Agents",
    h1: "AI agents connected to your company's processes and systems",
    eyebrow: "Agents & Intelligent Automation",
    description: "Planning and implementation of AI agents to query knowledge, support tasks, and interact with enterprise systems under defined rules.",
    intro: "Enterprise agents need more than good conversation: they need reliable context, controlled tools, appropriate permissions, and clear execution limits. We design experiences that fit real workflows.",
    benefits: [
      { title: "Contextual knowledge", text: "Connect the agent to authorized, task-relevant sources with attention to access and updates." },
      { title: "Actions under control", text: "Define permitted tools, business rules, human approval, and autonomy limits." },
      { title: "Observable operations", text: "Plan evaluation, logging, monitoring, and failure handling before scaling." },
    ],
    deliverables: [
      "Workflow and eligible task mapping",
      "Tool, source, and permission design",
      "Agent prototype with evaluation scenarios",
      "Deployment, monitoring, and evolution plan",
    ],
    faqs: [
      { question: "What is the difference between a chatbot and an AI agent?", answer: "A chatbot typically focuses on answering within a conversation. An agent can, within defined limits, query sources, use tools, and execute steps in a workflow. The degree of autonomy depends on the risk and the design of the solution." },
      { question: "Can agents perform actions in enterprise systems?", answer: "They can when appropriate integrations, least-privilege permissions, security controls, and approval criteria compatible with the action's risk are in place." },
      { question: "How do you prevent incorrect responses?", answer: "The architecture must combine appropriate sources, testing with real scenarios, continuous evaluation, clear limits, and routing to humans when confidence or context is insufficient." },
    ],
    cta: "Design an AI agent",
    serviceType: "ProfessionalService",
  },
];

// Task 3.2 — enterpriseLandingPagesEn
export const enterpriseLandingPagesEn: LandingContent[] = [
  {
    slug: "erp-dynamics",
    title: "ERP and Microsoft Dynamics",
    h1: "Microsoft Dynamics 365: implementation, integration, and evolution",
    eyebrow: "ERP & Dynamics 365 Consulting",
    description: "Microsoft Dynamics 365 consulting and implementation to unify CRM, ERP, and operations — with attention to data integration, business continuity, and sustainable evolution.",
    intro: "Microsoft Dynamics 365 brings CRM and ERP together on a connected platform — Sales, Marketing, Service, Finance, Commerce, and Supply Chain operating with shared data and aligned processes. UNIDAX handles implementation, integration, and evolution of these solutions with attention to your operational context, data quality, and business continuity at every stage.",
    benefits: [
      { title: "Business and platform alignment", text: "We map processes, rules, and KPIs before configuring modules — so the solution supports actual work, not the other way around." },
      { title: "Integration and data management", text: "We map dependencies, sources, and data quality from the start to reduce rework during migration and integrations with existing systems." },
      { title: "Operational continuity", text: "We plan go-live, training, and post-implementation support so operations stay stable during and after the transition." },
    ],
    capabilitiesEyebrow: "Dynamics 365 Modules",
    capabilitiesTitle: "One connected platform for the entire enterprise.",
    capabilities: [
      { title: "Dynamics 365 Sales", text: "Manage the sales cycle with pipeline visibility, relationship history, and up-to-date data — so sales teams act with context and consistency." },
      { title: "Dynamics 365 Marketing", text: "Plan and execute communication journeys connected to the CRM, with segmentation based on real customer data and direct integration with the sales pipeline." },
      { title: "Dynamics 365 Customer Service", text: "Centralize support, incident history, and a knowledge base so service teams resolve issues faster with less duplicated effort." },
      { title: "Dynamics 365 Finance", text: "Automate financial processes — accounts payable, receivable, accounting, and compliance — with real-time visibility and integration across all business areas." },
      { title: "Dynamics 365 Commerce", text: "Unify sales channels, inventory, and customer experience in retail and distribution operations, with shared data across store, online, and back-office." },
      { title: "Dynamics 365 Supply Chain", text: "Monitor and optimize planning, procurement, inventory, and logistics with end-to-end visibility and integration with partners and manufacturing systems." },
    ],
    deliverables: [
      "Process diagnostic and requirements gathering",
      "Solution design and integration architecture",
      "Module configuration and implementation",
      "Data migration and integration",
      "Testing and validation with key users",
      "Go-live, training, and adoption support",
      "Post-implementation support and evolution",
    ],
    faqs: [
      { question: "Does UNIDAX work with existing Dynamics environments?", answer: "Yes. We work on both new implementations and projects to evolve, correct, and restructure existing Dynamics environments. The starting point is always a diagnostic of the current state — customizations, integrations, data quality, and operational processes — before proposing any changes." },
      { question: "Can Dynamics 365 be integrated with AI and analytics data?", answer: "Yes. Dynamics 365 integrates natively with the Microsoft ecosystem — Power BI, Azure Synapse, Azure AI, and Copilot Studio. We also work with external integrations via API to connect Dynamics to AI models and data pipelines built outside the Microsoft environment." },
      { question: "How long does a Dynamics 365 implementation typically take?", answer: "It varies by scope. Implementations focused on one or two modules typically take 3 to 6 months. Projects covering multiple modules, complex data migrations, or integrations with legacy systems can extend to 9 to 18 months. We set realistic timelines in the initial diagnostic, based on scope and the client's available resources." },
      { question: "How is change management and user adoption handled?", answer: "We include change management within the project scope — not as a separate activity. This means involving key users from requirements gathering, running functional validations before go-live, and structuring training by usage profile. The goal is for the team to be ready to operate the system before cutover, reducing resistance and rework." },
      { question: "Does UNIDAX have a Microsoft relationship for licensing?", answer: "We are a Microsoft partner and can advise on Dynamics 365 licensing models. However, license acquisition is handled directly by the client or through authorized distributors — we do not resell licenses. Our work is in implementation, integration, and evolution of the solutions." },
    ],
    cta: "Talk about ERP and Dynamics",
    serviceType: "ProfessionalService",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    h1: "Tailored software for the processes that set your business apart",
    eyebrow: "Software Engineering",
    description: "Custom system development for enterprise needs, focused on integration, usability, security, and evolution.",
    intro: "When off-the-shelf tools don't fit your process, a custom system can connect steps, reduce manual work, and support new ways of operating. The scope starts from user needs and business goals.",
    benefits: [
      { title: "Process fit", text: "Built around real rules and workflows, avoiding unnecessary adaptations." },
      { title: "Integration", text: "Existing applications and data sources are considered from the architecture." },
      { title: "Planned maintenance", text: "Prioritize sustainable code, tests, and documentation appropriate to the project." },
    ],
    deliverables: [
      "Discovery and requirements",
      "Experience prototype and architecture",
      "Iterative development and testing",
      "Documentation and evolution plan",
    ],
    faqs: [
      { question: "How is the system scope defined?", answer: "Scope starts from objectives, users, processes, integrations, and constraints. Deliverables are prioritized and validated in stages to reduce uncertainty." },
      { question: "Can the system integrate with existing platforms?", answer: "Yes, when appropriate interfaces and technical conditions exist. Integrations, security, and migration are assessed during discovery." },
    ],
    cta: "Assess a software project",
    serviceType: "CustomSoftwareDevelopment",
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    h1: "Reliable data for better decisions",
    eyebrow: "Data & Intelligence",
    description: "Data and analytics services to integrate sources, improve information quality, and support enterprise decisions.",
    intro: "Useful reports depend on data that is accessible, consistent, and understood in business context. We help connect sources and organize information so that indicators support decisions and actions.",
    benefits: [
      { title: "Consistency", text: "Identify divergent definitions, gaps, and quality issues." },
      { title: "Business context", text: "Organize indicators around concrete questions and decisions." },
      { title: "Foundation for AI", text: "Assess governance, permissions, and quality before expanding AI use." },
    ],
    deliverables: [
      "Source and indicator mapping",
      "Quality and governance assessment",
      "Modeling and integration per scope",
      "Dashboards and metrics documentation",
    ],
    faqs: [
      { question: "Do I need to organize my data before adopting AI?", answer: "Not every project requires a large data initiative, but it is necessary to assess quality, access, context, and permissions for the chosen use case." },
      { question: "Can existing reports be modernized?", answer: "Yes. The work can start from current reports, validating indicators, sources, and decision needs." },
    ],
    cta: "Assess my data",
    serviceType: "ProfessionalService",
  },
  {
    slug: "power-platform",
    title: "Microsoft Power Platform",
    h1: "Automation and applications connected to real work",
    eyebrow: "Power Platform",
    description: "Consulting and development with Microsoft Power Platform to support automation, applications, and enterprise productivity.",
    intro: "Power Platform can accelerate business solutions when applied with governance, integration, and an understanding of the processes involved. We help identify what makes sense to automate and how to keep the solution sustainable.",
    benefits: [
      { title: "Purposeful automation", text: "Prioritize repetitive, measurable flows with well-understood rules and exceptions." },
      { title: "Useful applications", text: "Design experiences aligned with users' actual tasks and needs." },
      { title: "Governance", text: "Consider environments, access, lifecycle, and support from the start." },
    ],
    deliverables: [
      "Process mapping",
      "Automation or application proposal",
      "Implementation and validation with users",
      "Governance and sustainability guidance",
    ],
    faqs: [
      { question: "Can every process be automated?", answer: "No. It is important to evaluate volume, rule stability, exceptions, impact, and maintenance cost before automating." },
      { question: "Can Power Platform coexist with AI?", answer: "Yes. The combination depends on the scenario, available integrations, and security and governance requirements." },
    ],
    cta: "Identify automations",
    serviceType: "ProfessionalService",
  },
  {
    slug: "outsourcing-squads",
    title: "Technology Outsourcing and Squads",
    h1: "Technical capacity to accelerate priority projects",
    eyebrow: "Outsourcing & Squads",
    description: "Technology professionals and squads to support projects, system evolution, and enterprise transformation initiatives.",
    intro: "Strengthen your execution capacity with professionals aligned to the project's needs, team dynamics, and delivery objectives. The model is defined according to scope, competencies, and desired governance.",
    benefits: [
      { title: "Aligned competencies", text: "Define profiles and responsibilities based on the initiative's real needs." },
      { title: "Team integration", text: "Establish rituals, communication, and quality criteria from the start." },
      { title: "Delivery focus", text: "Track progress and priorities with transparency and ongoing alignment." },
    ],
    deliverables: [
      "Demand and profile understanding",
      "Allocation model definition",
      "Integration into project routine and governance",
      "Follow-up per service agreement",
    ],
    faqs: [
      { question: "Is it possible to hire individual professionals or a full squad?", answer: "The model can be evaluated according to the demand, scope, required competencies, and work management approach." },
      { question: "How is alignment with the internal team ensured?", answer: "Responsibilities, communication channels, quality criteria, and tracking rituals must be defined before work begins." },
    ],
    cta: "Talk about technical capacity",
    serviceType: "ProfessionalService",
  },
  {
    slug: "support-maintenance",
    title: "System Support and Maintenance",
    h1: "Continuity and evolution for essential systems",
    eyebrow: "Support & Maintenance",
    description: "Enterprise system support and maintenance focused on stability, incident resolution, and continuous evolution.",
    intro: "Critical systems require ongoing attention, consistent incident handling, and a clear view of priorities. The engagement model is defined considering the environment, criticality, responsibilities, and agreed service levels.",
    benefits: [
      { title: "Operational stability", text: "Organize service and prioritization according to criticality and impact." },
      { title: "Preserved knowledge", text: "Document incidents, solutions, and relevant dependencies." },
      { title: "Continuous evolution", text: "Use incident and demand patterns to guide improvements." },
    ],
    deliverables: [
      "Environment and responsibility mapping",
      "Channel and priority definition",
      "Service routine per scope",
      "Reports and improvement recommendations",
    ],
    faqs: [
      { question: "Can support be adapted to the existing environment?", answer: "Yes. The model must consider technologies, criticality, hours, demand volume, and agreed responsibilities." },
      { question: "Can support also include improvements?", answer: "It can, as long as the scope distinguishes between incidents, corrective maintenance, and evolutionary work, and establishes priorities and capacity." },
    ],
    cta: "Assess support and maintenance",
    serviceType: "ProfessionalService",
  },
];

// Task 3.3 — getSeoContent selector
export function getSeoContent(lang: Locale): {
  aiLandingPages: LandingContent[];
  enterpriseLandingPages: LandingContent[];
} {
  return {
    aiLandingPages:         lang === 'en-US' ? aiLandingPagesEn         : aiLandingPages,
    enterpriseLandingPages: lang === 'en-US' ? enterpriseLandingPagesEn : enterpriseLandingPages,
  };
}
