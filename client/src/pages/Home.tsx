import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Menu, X, ChevronRight, Heart, Users, AlertCircle, BookOpen, Lightbulb, Shield, ExternalLink } from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("introducao");

  const sections = [
    { id: "introducao", label: "Introdução", icon: BookOpen },
    { id: "conceitos", label: "Conceitos", icon: Lightbulb },
    { id: "legislacao", label: "Legislação", icon: Shield },
    { id: "neurodivergencia", label: "Neurodivergência", icon: Users },
    { id: "bullying", label: "Bullying", icon: AlertCircle },
    { id: "rede-apoio", label: "Rede de Apoio", icon: Heart },
    { id: "recursos", label: "Recursos", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-foreground">Guia de Inclusão</h1>
              <p className="text-xs text-muted-foreground">CENLEP</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={activeSection === section.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveSection(section.id)}
                className="text-xs"
              >
                {section.label}
              </Button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <nav className="container py-4 flex flex-col gap-2">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    setActiveSection(section.id);
                    setMobileMenuOpen(false);
                  }}
                  className="justify-start"
                >
                  <section.icon className="w-4 h-4 mr-2" />
                  {section.label}
                </Button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="container py-8 md:py-12">
        {/* Introdução */}
        {activeSection === "introducao" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Guia Rápido de Inclusão e Rede de Apoio
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Este guia foi desenvolvido para auxiliar os orientadores do Centro de Assistência e Promoção Social Nosso Lar (CENLEP) na promoção de práticas inclusivas e no combate ao bullying. A inclusão é um pilar fundamental para a construção de um ambiente acolhedor e equitativo.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 border-l-4 border-l-primary">
                  <h3 className="font-semibold text-foreground mb-2">Para Orientadores</h3>
                  <p className="text-sm text-muted-foreground">
                    Informações práticas e acessíveis sobre inclusão, neurodivergência e rede de apoio.
                  </p>
                </Card>
                <Card className="p-6 border-l-4 border-l-accent">
                  <h3 className="font-semibold text-foreground mb-2">Baseado em Pesquisa</h3>
                  <p className="text-sm text-muted-foreground">
                    Integra relatório de estágio supervisionado e os documentos oficiais relacionado à inclusão.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Conceitos Fundamentais */}
        {activeSection === "conceitos" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Conceitos Fundamentais de Inclusão</h2>
              <p className="text-lg text-muted-foreground mb-8">
                A compreensão dos conceitos de inclusão é essencial para a atuação dos orientadores.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-primary mb-3">Exclusão vs. Segregação</h3>
                <p className="text-muted-foreground">
                  Exclusão e segregação afastam indivíduos com base em suas diferenças, enquanto a integração os insere em um ambiente pré-existente.
                </p>
              </Card>
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-primary mb-3">Verdadeira Inclusão</h3>
                <p className="text-muted-foreground">
                  Implica na reorganização das práticas, dos ambientes e das relações institucionais para garantir a participação efetiva de todos.
                </p>
              </Card>
            </div>

            <div className="bg-secondary/20 rounded-lg p-8 border border-secondary/30">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Seis Tipos de Acessibilidade</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "Arquitetônica", desc: "Eliminação de barreiras físicas em espaços" },
                  { title: "Comunicacional", desc: "Acesso à informação sem barreiras" },
                  { title: "Metodológica", desc: "Adaptação de métodos e técnicas" },
                  { title: "Instrumental", desc: "Disponibilidade de ferramentas adaptadas" },
                  { title: "Programática", desc: "Acessibilidade em programas e políticas" },
                  { title: "Atitudinal", desc: "Percepção e interação com diferenças" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">{idx + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Legislação */}
        {activeSection === "legislacao" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Legislação e Direitos</h2>
              <p className="text-lg text-muted-foreground mb-8">
                O arcabouço legal brasileiro e internacional oferece suporte para a promoção da inclusão.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Lei Brasileira de Inclusão (LBI - Lei 13.146/2015)",
                  desc: "Garante condições de igualdade, assegurando dignidade e participação social para pessoas com deficiência.",
                  url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
                },
                {
                  title: "MEC 2008 - Política Nacional de Educação Especial",
                  desc: "Entende a inclusão como processo que envolve eliminação de barreiras atitudinais, pedagógicas e arquitetônicas.",
                  url: "https://portal.mec.gov.br/seesp/arquivos/pdf/politica.pdf",
                },
                {
                  title: "Estatuto da Criança e do Adolescente (ECA - Lei 8.069/1990)",
                  desc: "Reforça a proteção integral de crianças e adolescentes contra todas as formas de violência.",
                  url: "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm",
                },
                {
                  title: "Convenção da ONU sobre Direitos das Pessoas com Deficiência (2006)",
                  desc: "Marco internacional que promove a plena e igual participação de todas as pessoas com deficiência.",
                  url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d6949.htm",
                },
                {
                  title: "Lei 14.811/2024",
                  desc: "Criminaliza o bullying e o cyberbullying no Brasil, reforçando a importância de combater essas práticas.",
                  url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir fonte oficial: ${item.title}`}
                  className="block"
                >
                  <Card className="p-6 border-l-4 border-l-primary hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <ExternalLink className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    </div>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Neurodivergência */}
        {activeSection === "neurodivergencia" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Neurodivergência e Necessidades Específicas</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Os orientadores frequentemente lidam com usuários que apresentam neurodivergências ou necessidades específicas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Transtorno do Espectro Autista (TEA)",
                  desc: "Caracterizado por desafios na comunicação social e padrões restritos. Dicas: rotinas previsíveis, instruções claras, comunicação visual.",
                },
                {
                  title: "TDAH",
                  desc: "Envolve dificuldades de atenção, hiperatividade e impulsividade. Estratégias: ambientes organizados, pausas regulares, tarefas em etapas.",
                },
                {
                  title: "Deficiência Intelectual",
                  desc: "Limitações significativas no funcionamento intelectual. Apoio: instruções simples, repetição e reforço positivo.",
                },
                {
                  title: "Sofrimento Emocional",
                  desc: "Exige um olhar atento e acolhedor. Importante: criar espaço seguro e, quando necessário, encaminhar para apoio psicológico.",
                },
              ].map((item, idx) => (
                <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-semibold text-primary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </Card>
              ))}
            </div>

            <div className="bg-accent/10 rounded-lg p-8 border border-accent/30">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Dicas Práticas para Orientadores</h3>
              <ul className="space-y-4">
                {[
                  "Rotinas Previsíveis: Ajuda a reduzir ansiedade e oferece segurança",
                  "Instruções Claras e Objetivas: Evite ambiguidades e use linguagem simples",
                  "Acolhimento sem Julgamento: Crie um ambiente de confiança e respeito",
                  "Observação Atenta: Identifique sinais de dificuldades ou desconforto",
                  "Flexibilidade: Adapte as abordagens conforme as necessidades individuais",
                ].map((tip, idx) => (
                  <li key={idx} className="flex gap-4">
                    <ChevronRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Bullying */}
        {activeSection === "bullying" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Bullying e Cyberbullying</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Formas de violência que afetam profundamente o desenvolvimento e bem-estar dos indivíduos.
              </p>
            </div>

            <Tabs defaultValue="definicao" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="definicao">Definição</TabsTrigger>
                <TabsTrigger value="sinais">Sinais de Alerta</TabsTrigger>
                <TabsTrigger value="acao">Como Agir</TabsTrigger>
              </TabsList>

              <TabsContent value="definicao" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { type: "Físico", desc: "Agressões físicas diretas" },
                    { type: "Verbal", desc: "Insultos, apelidos pejorativos, provocações" },
                    { type: "Relacional", desc: "Exclusão social, fofocas, manipulação" },
                    { type: "Cyberbullying", desc: "Agressões por meios digitais" },
                  ].map((item, idx) => (
                    <Card key={idx} className="p-6 border-l-4 border-l-destructive">
                      <h4 className="font-semibold text-foreground mb-2">{item.type}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sinais" className="space-y-6">
                <div className="bg-destructive/10 rounded-lg p-8 border border-destructive/30">
                  <h3 className="text-xl font-semibold text-foreground mb-6">Fique atento a mudanças no comportamento:</h3>
                  <ul className="space-y-4">
                    {[
                      "Mudanças repentinas de humor ou comportamento (isolamento, irritabilidade)",
                      "Problemas físicos sem causa médica aparente (dores de cabeça, estômago)",
                      "Marcas físicas inexplicáveis ou pertences danificados",
                      "Queda no desempenho escolar ou desinteresse pelas atividades",
                    ].map((signal, idx) => (
                      <li key={idx} className="flex gap-4">
                        <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{signal}</span>
                      </li>
                    ))}
                  </ul>
                  <img
                    src="/assets/dados-sobre-bullying.png"
                    alt="Infográfico com dados sobre bullying e cyberbullying, sinais de alerta e ações preventivas"
                    className="mt-8 w-full rounded-lg border border-destructive/20 bg-white shadow-sm"
                  />
                </div>
              </TabsContent>

              <TabsContent value="acao" className="space-y-6">
                <div className="space-y-4">
                  {[
                    { step: "Acolher", desc: "Oferecer escuta ativa e apoio à vítima" },
                    { step: "Registrar", desc: "Documentar o ocorrido com detalhes" },
                    { step: "Acionar a Gestão", desc: "Informar a coordenação ou direção da instituição" },
                    { step: "Buscar Apoio Especializado", desc: "Encaminhar para psicólogos ou assistentes sociais" },
                  ].map((action, idx) => (
                    <Card key={idx} className="p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <span className="font-semibold text-primary">{idx + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{action.step}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{action.desc}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* Rede de Apoio */}
        {activeSection === "rede-apoio" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Rede de Apoio e Encaminhamentos</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Conhecer a rede de apoio disponível é fundamental para realizar encaminhamentos adequados.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  category: "Saúde Mental",
                  resource: "CAPS",
                  desc: "Centro de Atenção Psicossocial para atendimento psicossocial e psiquiátrico",
                },
                {
                  category: "Vulnerabilidade Social",
                  resource: "CRAS",
                  desc: "Centro de Referência de Assistência Social para apoio a famílias",
                },
                {
                  category: "Violência e Direitos",
                  resource: "CREAS",
                  desc: "Centro de Referência Especializado de Assistência Social",
                },
                {
                  category: "Proteção de Crianças",
                  resource: "Conselho Tutelar",
                  desc: "Proteção de crianças e adolescentes em risco",
                },
                {
                  category: "Saúde e Laudos",
                  resource: "UBS",
                  desc: "Unidade Básica de Saúde para atendimento médico",
                },
                {
                  category: "Recursos Específicos",
                  resource: "ABRA, ABDA, APAE",
                  desc: "Associações especializadas em TEA, TDAH e deficiência",
                },
              ].map((item, idx) => (
                <Card key={idx} className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{item.category}</h3>
                    <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {item.resource}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Recursos */}
        {activeSection === "recursos" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Capacitação e Recursos Adicionais</h2>
              <p className="text-lg text-muted-foreground mb-8">
                A busca por conhecimento e aprimoramento contínuo é essencial para os orientadores.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-primary mb-4">Plataformas de Aprendizagem</h3>
                <ul className="space-y-2">
                  {["AVAMEC", "Portal DIVERSA", "Coursera"].map((platform, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {platform}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-primary mb-4">Canais Educacionais</h3>
                <ul className="space-y-2">
                  {["YouTube MEC", "YouTube SME-SP"].map((channel, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {channel}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Filmes e Séries para Reflexão</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Extraordinário",
                    type: "Filme",
                    desc: "Aborda a inclusão e a aceitação de um menino com síndrome genética",
                  },
                  {
                    title: "Adolescência",
                    type: "Série",
                    desc: "Explora as relações interpessoais e os impactos do bullying na saúde mental",
                  },
                  {
                    title: "As Vantagens de Ser Invisível",
                    type: "Filme",
                    desc: "Trata de traumas, amizade e saúde mental na adolescência",
                  },
                  {
                    title: "Lou",
                    type: "Curta-metragem Pixar",
                    desc: "Uma lição sobre empatia e a importância de entender a perspectiva do outro",
                  },
                ].map((media, idx) => (
                  <Card key={idx} className="p-6 border-l-4 border-l-accent hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{media.title}</h4>
                      <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                        {media.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{media.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/5 mt-16">
        <div className="container py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Sobre este Guia</h4>
              <p className="text-sm text-muted-foreground">
                Desenvolvido como resultado de estágio supervisionado em contextos psicossociais na Universidade Cruzeiro do Sul.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Autores</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Joyce Gomes Neves de Oliveira</li>
                <li>Monica Souza Rodrigues</li>
                <li>Ozana Bessa Alves do Nascimento</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Orientação</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Beatriz Cabral Pinheiro (CRP 06/168732)</li>
                <li>Francisco Maurício Araújo dos Santos (CRP 06/61740)</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 CENLEP - Centro de Assistência e Promoção Social Nosso Lar</p>
            <p className="mt-2">Guia Rápido de Inclusão e Rede de Apoio para Orientadores</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
