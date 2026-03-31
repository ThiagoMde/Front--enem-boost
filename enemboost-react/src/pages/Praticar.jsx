import { Calculator, BookOpen, Flask, ListNumbers, Clock } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

export default function Praticar() {
    return (
        <div className="container" style={{ maxWidth: '1000px', padding: 0 }}>
            <div className="page-header">
                <h1>Pratique com Simulados</h1>
                <p>Preparamos para o ENEM com questões reais de edições anteriores e monitoramento do tempo.</p>
            </div>

            {/* Filters */}
            <div className="filters">
                <button className="filter-chip active">Simulados</button>
                <button className="filter-chip"><div className="dot dot-math"></div> Matemática</button>
                <button className="filter-chip"><div className="dot dot-lang"></div> Linguagens</button>
                <button className="filter-chip"><div className="dot dot-nature"></div> Ciências da Natureza</button>
                <button className="filter-chip"><div className="dot dot-human"></div> Ciências Humanas</button>
            </div>

            {/* Featured Exam */}
            <div className="featured-exam">
                <div className="featured-content">
                    <span className="featured-label">Novidade da Semana</span>
                    <h2>Simulado Geral Nacional #1</h2>
                    <p>Este simulado abrange todas as áreas do conhecimento com o mesmo peso e distribuição exata do ENEM. Ideal para diagnosticar seu nível atual.</p>
                    
                    <div className="featured-stats">
                        <div className="stat-item">
                            <span>Questões</span>
                            <span>90</span>
                        </div>
                        <div className="stat-item">
                            <span>Tempo Sugerido</span>
                            <span>4h 30m</span>
                        </div>
                        <div className="stat-item">
                            <span>Média Geral</span>
                            <span>650.5</span>
                        </div>
                        <div className="stat-item">
                            <span>Ranking</span>
                            <span>2</span>
                        </div>
                    </div>
                    
                    <button className="btn btn-primary" style={{ padding: '12px 32px' }}>Iniciar Simulado</button>
                </div>
            </div>

            {/* Area Exams */}
            <div className="card-section">
                <h2>Criados por Área</h2>
                <Link to="#" className="view-all">Ver todos</Link>
            </div>

            <div className="exams-grid">
                {/* Exam Card 1 */}
                <div className="exam-card">
                    <div className="exam-card-header">
                        <div className="icon-box icon-math">
                            <Calculator weight="fill" />
                        </div>
                        <span className="badge-outline">FÁCIL</span>
                    </div>
                    <h3>Matemática Básica I</h3>
                    <p>Revisão de porcentagem, proporções e estatística básica. Ótimo para embasar o resto.</p>
                    <div className="exam-meta">
                        <div><ListNumbers /> 45 questões</div>
                        <div><Clock /> 2h 30m</div>
                    </div>
                    <button className="btn btn-primary" style={{ backgroundColor: 'var(--text-main)', color: 'white' }}>Continuar</button>
                </div>

                {/* Exam Card 2 */}
                <div className="exam-card">
                    <div className="exam-card-header">
                        <div className="icon-box icon-lang">
                            <BookOpen weight="fill" />
                        </div>
                        <span className="badge-outline">MÉDIO</span>
                    </div>
                    <h3>Interpretação Avançada</h3>
                    <p>Textos complexos, literatura e inferência que mais caem em referências e coesão.</p>
                    <div className="exam-meta">
                        <div><ListNumbers /> 45 questões</div>
                        <div><Clock /> 2h 30m</div>
                    </div>
                    <button className="btn btn-outline">Iniciar Simulado</button>
                </div>

                {/* Exam Card 3 */}
                <div className="exam-card">
                    <div className="exam-card-header">
                        <div className="icon-box icon-nature">
                            <Flask weight="fill" />
                        </div>
                        <span className="badge-outline">DIFÍCIL</span>
                    </div>
                    <h3>Química e Biologia Geral</h3>
                    <p>Questões integradas sobre ecossistemas, metabolismo e reações químicas.</p>
                    <div className="exam-meta">
                        <div><ListNumbers /> 25 questões</div>
                        <div><Clock /> 1h 30m</div>
                    </div>
                    <button className="btn btn-outline">Iniciar Simulado</button>
                </div>
            </div>

            {/* Progress Banner */}
            <div className="progress-banner">
                <div className="progress-banner-text">
                    <h2>Seu progresso é a nossa meta.</h2>
                    <p>Você já completou 12 simulados este mês. Mantenha o ritmo e garanta sua vaga na universidade dos sonhos.</p>
                </div>
                <div className="progress-banner-stats">
                    <div className="pb-stat">
                        <strong>842</strong>
                        <span>Acertos</span>
                    </div>
                    <div className="pb-stat">
                        <strong>15h</strong>
                        <span>Tempo de Estudo</span>
                    </div>
                    <div className="pb-stat">
                        <strong>92%</strong>
                        <span>Progresso</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
