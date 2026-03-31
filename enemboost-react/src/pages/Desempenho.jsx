import { Link } from 'react-router-dom';
import { ArrowUp, ArrowDown } from '@phosphor-icons/react';

export default function Desempenho() {
    return (
        <div className="container" style={{ maxWidth: '1000px', padding: 0 }}>
            <div className="page-header" style={{ marginBottom: '24px' }}>
                <h1>Seu Desempenho</h1>
                <p>Acompanhe sua evolução rumo à aprovação no ENEM 2024.</p>
            </div>

            <div className="page-tabs">
                <Link to="#" className="tab-link active">Visão Geral</Link>
                <Link to="#" className="tab-link">Análise de Matérias</Link>
                <Link to="#" className="tab-link">Histórico de Simulados</Link>
            </div>

            {/* Stats Grid 4 */}
            <div className="stats-grid-4">
                <div className="stat-card">
                    <div className="stat-card-title">
                        Nota Geral
                    </div>
                    <div className="stat-value">
                        742.5
                        <span className="stat-sub text-green">+2.4%</span>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-title">
                        Simulados Feitos
                        <span className="badge-green">BOM</span>
                    </div>
                    <div className="stat-value">
                        12
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-title">
                        Média Acertos
                        <span className="badge-orange">FALTA POUCO</span>
                    </div>
                    <div className="stat-value">
                        65%
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-card-title">
                        Tempo de Estudo
                    </div>
                    <div className="stat-value">
                        124h
                        <span style={{ fontSize: '14px', fontWeight: 500, marginLeft: '-4px' }}></span>
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title">Evolução da Nota</div>
                        <div className="chart-filters">
                            <button>1 Sem</button>
                            <button>1 Mês</button>
                            <button>3 Meses</button>
                            <button className="active">Tudo</button>
                        </div>
                    </div>
                    <div className="line-chart-placeholder">
                        <svg preserveAspectRatio="none" viewBox="0 0 500 200">
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path d="M0,150 L100,160 L200,120 L300,140 L400,80 L500,40 L500,200 L0,200 Z" fill="url(#gradient)" />
                            <polyline points="0,150 100,160 200,120 300,140 400,80 500,40" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="100" cy="160" r="4" fill="white" stroke="#2563EB" strokeWidth="2" />
                            <circle cx="200" cy="120" r="4" fill="white" stroke="#2563EB" strokeWidth="2" />
                            <circle cx="300" cy="140" r="4" fill="white" stroke="#2563EB" strokeWidth="2" />
                            <circle cx="400" cy="80" r="4" fill="white" stroke="#2563EB" strokeWidth="2" />
                            <circle cx="500" cy="40" r="4" fill="white" stroke="#2563EB" strokeWidth="2" />
                        </svg>
                    </div>
                    <div className="chart-axis-x">
                        <span>Jan</span>
                        <span>Fev</span>
                        <span>Mar</span>
                        <span>Abr</span>
                        <span>Mai</span>
                        <span>Jun</span>
                    </div>
                </div>

                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title">Pontos por Área</div>
                    </div>
                    
                    <div className="bar-chart-container">
                        <div className="bar-item">
                            <div className="bar-label">
                                <span>Linguagens</span>
                                <span>680 pts</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: '68%', backgroundColor: 'var(--color-lang)' }}></div>
                            </div>
                        </div>

                        <div className="bar-item">
                            <div className="bar-label">
                                <span>C. Humanas</span>
                                <span>710 pts</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: '71%', backgroundColor: 'var(--color-human)' }}></div>
                            </div>
                        </div>

                        <div className="bar-item">
                            <div className="bar-label">
                                <span>C. da Natureza</span>
                                <span>610 pts</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: '61%', backgroundColor: 'var(--color-nature)' }}></div>
                            </div>
                        </div>

                        <div className="bar-item">
                            <div className="bar-label">
                                <span>Matemática</span>
                                <span>820 pts</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: '82%', backgroundColor: 'var(--color-math)' }}></div>
                            </div>
                        </div>

                        <div className="bar-item">
                            <div className="bar-label">
                                <span>Redação</span>
                                <span>920 pts</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ width: '92%', backgroundColor: 'var(--color-essay)' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="card-section" style={{ marginBottom: '24px' }}>
                <h2>Histórico de Simulados</h2>
                <Link to="#" className="view-all">Ver todos</Link>
            </div>

            <div className="chart-card" style={{ padding: 0, overflow: 'auto' }}>
                <table className="history-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Nome</th>
                            <th>Nota</th>
                            <th>Situação</th>
                            <th>Ação</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>12 Jan, 2024</td>
                            <td className="h-name">Simulado Nacional #01</td>
                            <td>742</td>
                            <td><span className="h-trend trend-up"><ArrowUp weight="bold" /></span></td>
                            <td><button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '13px' }}>Revisar</button></td>
                        </tr>
                        <tr>
                            <td>28 Fev, 2024</td>
                            <td className="h-name">Simulado Enem Boost</td>
                            <td>690</td>
                            <td><span className="h-trend trend-down"><ArrowDown weight="bold" /></span></td>
                            <td><button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '13px' }}>Revisar</button></td>
                        </tr>
                        <tr>
                            <td>14 Mar, 2024</td>
                            <td className="h-name">Simulado Oficial 2023</td>
                            <td>810</td>
                            <td><span className="h-trend trend-up"><ArrowUp weight="bold" /></span></td>
                            <td><button className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '13px' }}>Revisar</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    );
}
