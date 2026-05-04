import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { FileCheck, AlertCircle, Clock, Upload } from 'lucide-react';

const stats = [
    { label: 'Processados Hoje', value: '1.248', icon: FileCheck, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Em Processamento', value: '34', icon: Upload, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Erros de Leitura', value: '12', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
    { label: 'Tempo Médio', value: '1.2s', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
];

const recentActivity = [
    { id: 1, file: 'NFS-XPTO-2023-12.pdf', company: 'Tech Solutions Ltda', time: '2 min atrás', status: 'success' },
    { id: 2, file: 'Lote-004-Serviços.pdf', company: 'Agro Business SA', time: '5 min atrás', status: 'processing' },
    { id: 3, file: 'NFS-e_Erro_Scan.pdf', company: 'Tech Solutions Ltda', time: '12 min atrás', status: 'error' },
    { id: 4, file: 'Relatorio_Fiscal_01.pdf', company: 'Padaria Central', time: '15 min atrás', status: 'success' },
];

export default function Dashboard() {
    return (
        <div>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Visão Geral</h1>
                    <p className="text-gray-500">Monitoramento em tempo real das conversões</p>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-6 mb-8" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
                {stats.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="flex items-center gap-4 p-6">
                            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-6" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                <Card className="col-span-2" style={{ gridColumn: 'span 2 / span 2' }}>
                    <CardHeader>
                        <h3 className="font-semibold text-lg">Atividade Recente</h3>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-4">
                            {recentActivity.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md border border-transparent hover:border-gray-100 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${item.status === 'success' ? 'bg-green-500' :
                                                item.status === 'processing' ? 'bg-blue-500' : 'bg-red-500'
                                            }`} />
                                        <div>
                                            <p className="font-medium text-gray-900">{item.file}</p>
                                            <p className="text-xs text-gray-500">{item.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-gray-400">{item.time}</span>
                                        <Badge variant={item.status}>
                                            {item.status === 'success' ? 'Concluído' :
                                                item.status === 'processing' ? 'Processando' : 'Erro'}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <h3 className="font-semibold text-lg">Status do Sistema</h3>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-6">
                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium text-gray-700">Fila de Processamento</span>
                                    <span className="text-sm text-gray-500">85%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm font-medium text-gray-700">Uso da API</span>
                                    <span className="text-sm text-gray-500">42%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                                </div>
                            </div>

                            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 mt-2">
                                <p className="text-sm text-blue-800">
                                    <strong>Dica:</strong> O volume está alto hoje. Priorize uploads menores para resultados mais rápidos.
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
