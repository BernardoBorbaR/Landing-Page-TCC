import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Github, ExternalLink, Heart, Users, Code2, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">LibrasConnect</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
            <Heart className="w-4 h-4" />
            Projeto Open Source
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Tradutor Automático de{" "}
            <span className="text-primary">Libras</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Uma ferramenta inovadora para quebrar barreiras de comunicação e promover a inclusão da comunidade surda através da tecnologia.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto gap-2"
              asChild
            >
              <a href="https://tcc-librasconnect.onrender.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5" />
                Acessar Tradutor
              </a>
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto gap-2"
              asChild
            >
              <a href="https://github.com/BernardoBorbaR/TCC-LibrasConnect" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
                Ver no GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Open Source Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                Por que Open Source?
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A Língua Brasileira de Sinais possui milhares de sinais, e é impossível para uma equipe de duas pessoas catalogar e implementar todos eles sozinha.
              </p>
            </div>

            <Card className="border-2">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      Colaboração da Comunidade
                    </h4>
                    <p className="text-muted-foreground">
                      Ao abrir o código-fonte, convidamos programadores, estudantes e entusiastas da tecnologia a contribuir com novos sinais, melhorias e correções. Juntos, podemos criar uma ferramenta verdadeiramente completa.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      Transparência e Aprendizado
                    </h4>
                    <p className="text-muted-foreground">
                      Desenvolvedores podem aprender com o código, estudar as técnicas de reconhecimento de gestos utilizando MediaPipe e React, e aplicar esse conhecimento em seus próprios projetos de acessibilidade.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      Impacto Social
                    </h4>
                    <p className="text-muted-foreground">
                      Cada contribuição ajuda a comunidade surda. Este projeto alinha-se aos Objetivos de Desenvolvimento Sustentável (ODS 9 e 10), promovendo inovação e reduzindo desigualdades através da tecnologia.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-accent rounded-xl p-8 text-center space-y-4">
              <h4 className="text-2xl font-bold text-accent-foreground">
                Faça Parte dessa Transformação
              </h4>
              <p className="text-accent-foreground/80 max-w-2xl mx-auto">
                Seja você um desenvolvedor experiente ou alguém começando sua jornada na programação, sua contribuição é valiosa. Juntos, podemos construir uma ponte de comunicação que beneficie milhões de brasileiros.
              </p>
              <Button size="lg" className="mt-4 gap-2" asChild>
                <a href="https://github.com/BernardoBorbaR/TCC-LibrasConnect" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                  Contribuir no GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">2.3M+</div>
              <p className="text-muted-foreground">Brasileiros com surdez severa</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">100%</div>
              <p className="text-muted-foreground">Código aberto</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">∞</div>
              <p className="text-muted-foreground">Possibilidades de impacto</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Desenvolvido por Arthur Leite, Bernardo de Borba Raimundo e Rodrigo Henrich
          </p>
          <p className="mt-2">
            Escola Técnica Estadual Monteiro Lobato - CIMOL
          </p>
          <p className="mt-4">
            © 2024 LibrasConnect. Projeto open source sob licença MIT.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
