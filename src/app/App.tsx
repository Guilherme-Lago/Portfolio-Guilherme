import { Github, Linkedin, Mail, Code2, Database, Layout, Wrench, BarChart3, Users, TrendingUp, Target, Download, Settings, Zap, FileText } from 'lucide-react';
import { Button } from './components/Button';
import { Badge } from './components/Badge';
import { ProjectCard } from './components/ProjectCard';
import { HowItWorksStep } from './components/HowItWorksStep';
import imagePrimary from '../imports/image-1.png';
import imageSecondary from '../imports/image.png';
import imageTertiary from '../imports/image-3.png';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="relative container mx-auto px-6 py-24 md:py-40">
        {/* Background glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl mb-8 bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent leading-tight">
              Construo sistemas inteligentes que transformam dados em decisões estratégicas
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-white/70 mb-14 max-w-3xl mx-auto leading-relaxed">
            Desenvolvendo plataformas backend escaláveis e orientadas a dados para resolver problemas reais
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-20">
            <Button variant="primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              Ver Projetos
            </Button>
            <Button variant="secondary" href="https://github.com">
              <Github className="w-5 h-5" />
              GitHub
            </Button>
            <Button variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contato
            </Button>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-white/5 to-white/0 border border-white/20 rounded-2xl p-12 backdrop-blur-sm shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="group flex flex-col items-center transition-transform hover:scale-105 cursor-pointer">
                  <BarChart3 className="w-14 h-14 text-blue-400 mb-3 group-hover:text-blue-300 transition-colors" />
                  <div className="text-sm text-white/60 group-hover:text-white/80 transition-colors text-center">
                    Análise de dados para tomada de decisão
                  </div>
                </div>
                <div className="group flex flex-col items-center transition-transform hover:scale-105 cursor-pointer">
                  <Code2 className="w-14 h-14 text-blue-400 mb-3 group-hover:text-blue-300 transition-colors" />
                  <div className="text-sm text-white/60 group-hover:text-white/80 transition-colors text-center">
                    Arquitetura backend escalável
                  </div>
                </div>
                <div className="group flex flex-col items-center transition-transform hover:scale-105 cursor-pointer">
                  <Target className="w-14 h-14 text-blue-400 mb-3 group-hover:text-blue-300 transition-colors" />
                  <div className="text-sm text-white/60 group-hover:text-white/80 transition-colors text-center">
                    Soluções com impacto real
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Project Section */}
      <section id="projects" className="container mx-auto px-6 py-24">
        <div className="max-w-7xl mx-auto">

          {/* Section Label */}
          <div className="mb-10">
            <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">Projeto em Destaque</span>
            <div className="mt-3 w-12 h-px bg-blue-500/50"></div>
          </div>

          {/* Card Container */}
          <div className="bg-gradient-to-br from-blue-600/8 via-white/2 to-transparent border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2 min-h-[680px]">

              {/* ─── Left Column — Content ─── */}
              <div className="flex flex-col justify-between p-10 md:p-14 border-b lg:border-b-0 lg:border-r border-white/8">

                {/* Top block */}
                <div>
                  {/* Status badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600/15 border border-blue-500/30 rounded-full mb-8">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-300 text-xs font-medium tracking-wide">Plataforma real em construção</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-3xl md:text-4xl xl:text-5xl mb-10 leading-tight text-white">
                    Plataforma de Análise e Scouting de Jogadores de Futebol
                  </h2>

                  {/* Problem / Solution */}
                  <div className="space-y-4 mb-10">
                    <div className="rounded-xl border border-white/8 bg-white/3 p-6">
                      <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold mb-2">Problema</p>
                      <p className="text-white/70 leading-relaxed">
                        Clubes tomam decisões com base limitada em dados, sem visão estratégica completa sobre performance e fit tático.
                      </p>
                    </div>

                    <div className="rounded-xl border border-blue-500/20 bg-blue-600/5 p-6">
                      <p className="text-blue-400 text-xs uppercase tracking-widest font-semibold mb-2">Solução</p>
                      <p className="text-white/70 leading-relaxed">
                        Plataforma que utiliza múltiplos fatores para gerar análises inteligentes e suportar decisões estratégicas baseadas em dados.
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-10">
                    <p className="text-white/40 text-xs uppercase tracking-widest font-medium mb-5">Features principais</p>
                    <ul className="space-y-3">
                      {[
                        { icon: TrendingUp, text: 'Modelo próprio de avaliação para geração de Overall inteligente' },
                        { icon: Users,      text: 'Comparação avançada entre jogadores baseada em múltiplos dados' },
                        { icon: Target,     text: 'Análise de compatibilidade tática para decisões estratégicas' },
                        { icon: BarChart3,  text: 'Relatórios executivos para suporte à contratação' },
                      ].map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/70">
                          <div className="mt-0.5 flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600/15 border border-blue-500/20">
                            <feature.icon className="w-3.5 h-3.5 text-blue-400" />
                          </div>
                          <span className="leading-snug pt-0.5">{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom block — Tech stack */}
                <div className="pt-6 border-t border-white/8">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'Prisma', 'PostgreSQL', 'APIs Externas', 'TypeScript'].map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* ─── Right Column — Visual Showcase ─── */}
              <div className="flex flex-col gap-6 p-10 md:p-14 bg-white/[0.01]">

                {/* Primary image — Radar comparison */}
                <figure className="group relative">
                  <div className="absolute -inset-4 bg-blue-600/15 blur-3xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl shadow-blue-950/40 transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-blue-600/20 group-hover:-translate-y-0.5">
                    <img
                      src={imagePrimary}
                      alt="Comparação multidimensional de jogadores com radar chart"
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="mt-3 text-white/60 text-sm leading-snug">
                    Comparação multidimensional de jogadores
                  </figcaption>
                </figure>

                {/* Secondary images grid */}
                <div className="grid grid-cols-2 gap-5">
                  <figure className="group relative">
                    <div className="relative rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-xl shadow-black/40 transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-blue-600/20 group-hover:-translate-y-0.5">
                      <img
                        src={imageSecondary}
                        alt="Player Profile com Target Now"
                        className="w-full h-auto block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-white/55 text-xs leading-snug">
                      Análise de decisão com recomendação automática
                    </figcaption>
                  </figure>

                  <figure className="group relative">
                    <div className="relative rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-xl shadow-black/40 transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-blue-600/20 group-hover:-translate-y-0.5">
                      <img
                        src={imageTertiary}
                        alt="Ranking Inteligente de jogadores"
                        className="w-full h-auto block"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-white/55 text-xs leading-snug">
                      Identificação de talentos baseada em dados
                    </figcaption>
                  </figure>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Como funciona a plataforma</h2>
            <p className="text-white/60 text-lg">Processo de transformação de dados brutos em insights estratégicos</p>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-10 backdrop-blur-sm">
            <HowItWorksStep
              step={1}
              icon={Download}
              title="Coleta de dados"
              description="Integração com APIs externas para extração de dados de performance, estatísticas e histórico de jogadores"
            />
            <HowItWorksStep
              step={2}
              icon={Settings}
              title="Processamento e normalização"
              description="Tratamento, limpeza e padronização dos dados para garantir consistência e qualidade das análises"
            />
            <HowItWorksStep
              step={3}
              icon={Zap}
              title="Cálculo de métricas"
              description="Aplicação de algoritmos próprios para cálculo de Overall, análise de impacto, consistência e fit tático"
            />
            <HowItWorksStep
              step={4}
              icon={FileText}
              title="Geração de insights e relatórios"
              description="Produção de relatórios executivos com análises comparativas e recomendações estratégicas para tomada de decisão"
              isLast
            />
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-12">Outros Projetos</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <ProjectCard
              title="API para processamento e análise de dados em larga escala"
              description="Sistema REST robusto para ingestão e processamento de grandes volumes de dados"
              technologies={['Node.js', 'Express', 'MongoDB']}
            />
            <ProjectCard
              title="Dashboard de visualização de métricas em tempo real"
              description="Plataforma interativa com gráficos e visualizações dinâmicas de dados"
              technologies={['React', 'D3.js', 'WebSocket']}
            />
            <ProjectCard
              title="Sistema inteligente de recomendação baseado em comportamento"
              description="Engine de recomendações com aprendizado contínuo do perfil do usuário"
              technologies={['Python', 'FastAPI', 'Redis']}
            />
            <ProjectCard
              title="Pipeline automatizado de dados (ETL)"
              description="Arquitetura para extração, transformação e carga de dados em diferentes fontes"
              technologies={['Node.js', 'PostgreSQL', 'Docker']}
            />
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-4">Stack Tecnológica</h2>
          <p className="text-white/60 mb-16 text-lg">Ferramentas e tecnologias que utilizo para construir soluções</p>

          {/* Principais Tecnologias */}
          <div className="mb-12">
            <h3 className="text-blue-400 text-sm uppercase tracking-wider mb-6">Principais Tecnologias</h3>
            <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-8">
              <div className="flex flex-wrap gap-3">
                {['Node.js', 'PostgreSQL', 'Prisma', 'TypeScript'].map((tech) => (
                  <span key={tech} className="px-5 py-2.5 rounded-full bg-blue-600/20 text-blue-300 border border-blue-600/40 text-base shadow-lg">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Complementares */}
          <div>
            <h3 className="text-blue-400 text-sm uppercase tracking-wider mb-6">Complementares</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-blue-600/20 p-2 rounded-lg">
                    <Code2 className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="text-lg text-white">Backend</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['Python', 'Express', 'FastAPI'].map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-blue-600/20 p-2 rounded-lg">
                    <Database className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="text-lg text-white">Banco de Dados</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['MongoDB', 'Redis', 'MySQL'].map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-blue-600/20 p-2 rounded-lg">
                    <Layout className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="text-lg text-white">Frontend</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['React', 'Next.js', 'Tailwind', 'D3.js'].map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="bg-blue-600/20 p-2 rounded-lg">
                    <Wrench className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="text-lg text-white">Ferramentas</h4>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['Docker', 'Git', 'VS Code', 'Postman'].map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-12 text-center backdrop-blur-sm">
            <h2 className="text-4xl mb-8">Sobre</h2>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              Desenvolvedor em formação focado na construção de sistemas escaláveis e orientados a dados.
              Atualmente desenvolvendo soluções voltadas à análise esportiva, com foco em reduzir incertezas
              e melhorar a tomada de decisão através de dados.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-6 py-24 pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Contato</h2>
          <p className="text-white/60 mb-12 text-lg">Entre em contato para discutir projetos ou oportunidades</p>

          <div className="flex flex-wrap gap-5 justify-center">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-600/40 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Github className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="text-lg">GitHub</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-600/40 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Linkedin className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="text-lg">LinkedIn</span>
            </a>

            <a
              href="mailto:contato@email.com"
              className="group flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/20 hover:border-blue-600/40 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Mail className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
              <span className="text-lg">Email</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto px-6 text-center text-white/40">
          <p>© 2026 - Desenvolvedor Backend & Data Analytics</p>
        </div>
      </footer>
    </div>
  );
}