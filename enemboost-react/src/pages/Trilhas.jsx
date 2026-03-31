import { ChartDonut, CheckSquareOffset, CalendarCheck, TrendUp, PlayCircle, ListDashes, PencilSimple } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

export default function Trilhas() {
    return (
        <div className="container" style={{ maxWidth: '1000px', padding: 0 }}>
            <div className="page-header">
                <h1>Minhas Trilhas</h1>
                <p>Sua rota de progresso e domínio do edital do ENEM.</p>
            </div>

            {/* Stats Row */}
            <div className="stats-row">
                <div className="stat-card">
                    <div className="stat-card-title">
                        Progresso Geral
                        <ChartDonut weight="fill" style={{ color: 'var(--primary)', fontSize: '20px' }} />
                    </div>
                    <div className="stat-value">
                        64%
                        <span className="stat-sub text-green"><TrendUp /> +5% esta semana</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-title">
                        Questões Respondidas
                        <CheckSquareOffset weight="fill" style={{ color: 'var(--color-nature)', fontSize: '20px' }} />
                    </div>
                    <div className="stat-value">
                        1,248
                        <span className="stat-sub text-red" style={{ opacity: 0.8 }}>-12% na taxa de erro</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-card-title">
                        Dias de Estudo
                        <CalendarCheck weight="fill" style={{ color: 'var(--color-human)', fontSize: '20px' }} />
                    </div>
                    <div className="stat-value">
                        15 <span style={{ fontSize: '16px', marginLeft: '-4px' }}>dias</span>
                        <span className="stat-sub text-green">em uma rodada!</span>
                    </div>
                </div>
            </div>

            {/* Trails Grid */}
            <div className="card-section">
                <h2>Trilhas em Andamento</h2>
                <Link to="#" className="view-all">Ver todas</Link>
            </div>

            <div className="trails-grid">
                {/* Trail Card 1 */}
                <div className="trail-card tc-math">
                    <div className="trail-header">
                        <div className="trail-title">Matemática do ENEM</div>
                        <div className="trail-badge">BÁSICO</div>
                    </div>
                    <div className="trail-progress-info">
                        <span>Em progresso</span>
                        <span>78%</span>
                    </div>
                    <div className="trail-progress-bar">
                        <div className="trail-progress-fill" style={{ width: '78%' }}></div>
                    </div>
                    <button className="btn">Continuar</button>
                </div>

                {/* Trail Card 2 */}
                <div className="trail-card tc-lang">
                    <div className="trail-header">
                        <div className="trail-title">Linguagens e Códigos</div>
                        <div className="trail-badge">MÉDIO</div>
                    </div>
                    <div className="trail-progress-info">
                        <span>Em progresso</span>
                        <span>42%</span>
                    </div>
                    <div className="trail-progress-bar">
                        <div className="trail-progress-fill" style={{ width: '42%' }}></div>
                    </div>
                    <button className="btn">Continuar</button>
                </div>

                {/* Trail Card 3 */}
                <div className="trail-card tc-nature">
                    <div className="trail-header">
                        <div className="trail-title">Ciências da Natureza</div>
                        <div className="trail-badge">BÁSICO</div>
                    </div>
                    <div className="trail-progress-info">
                        <span>Em progresso</span>
                        <span>15%</span>
                    </div>
                    <div className="trail-progress-bar">
                        <div className="trail-progress-fill" style={{ width: '15%' }}></div>
                    </div>
                    <button className="btn">Continuar</button>
                </div>

                {/* Trail Card 4 */}
                <div className="trail-card tc-human">
                    <div className="trail-header">
                        <div className="trail-title">Redação Nota 1000</div>
                        <div className="trail-badge">AVANÇADO</div>
                    </div>
                    <div className="trail-progress-info">
                        <span>Em progresso</span>
                        <span>90%</span>
                    </div>
                    <div className="trail-progress-bar">
                        <div className="trail-progress-fill" style={{ width: '90%' }}></div>
                    </div>
                    <button className="btn">Continuar</button>
                </div>
            </div>

            {/* Next Steps */}
            <div className="card-section">
                <h2>Próximos Passos</h2>
                <Link to="#" className="view-all">Ver todos</Link>
            </div>

            <div className="steps-list">
                <div className="step-item">
                    <div className="step-info">
                        <div className="step-icon si-blue">
                            <PlayCircle weight="fill" />
                        </div>
                        <div className="step-text">
                            <h4>Aula: Probabilidade e Estatística</h4>
                            <p>Matemática &bull; 45 min restantes</p>
                        </div>
                    </div>
                    <button className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '13px' }}>Iniciar</button>
                </div>

                <div className="step-item">
                    <div className="step-info">
                        <div className="step-icon si-green">
                            <ListDashes weight="fill" />
                        </div>
                        <div className="step-text">
                            <h4>Lista de Exercícios: Óptica</h4>
                            <p>Física &bull; 24 questões</p>
                        </div>
                    </div>
                    <button className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '13px' }}>Iniciar</button>
                </div>

                <div className="step-item">
                    <div className="step-info">
                        <div className="step-icon si-yellow">
                            <PencilSimple weight="fill" />
                        </div>
                        <div className="step-text">
                            <h4>Simulado: Zero #4</h4>
                            <p>Redação estilo ENEM &bull; 1h 30m</p>
                        </div>
                    </div>
                    <button className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '13px', color: 'var(--primary)' }}>Lembrete</button>
                </div>
            </div>
        </div>
    );
}
