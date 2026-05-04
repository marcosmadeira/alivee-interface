import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Building2, MoreVertical, Plus } from 'lucide-react';

const companies = [
    { id: 1, name: 'Madeira Contabilidade ME', cnpj: '12.345.678/0001-90', email: 'contato@madeira.com.br', status: 'active', files: 1240 },
    { id: 2, name: 'Tech Solutions Ltda', cnpj: '98.765.432/0001-10', email: 'financeiro@techsolutions.io', status: 'active', files: 850 },
    { id: 3, name: 'Agro Business SA', cnpj: '45.123.789/0001-01', email: 'fiscal@agrobusiness.com', status: 'warning', files: 3200 },
    { id: 4, name: 'Padaria Central', cnpj: '11.111.111/0001-11', email: 'joao@padariacentral.com', status: 'inactive', files: 120 },
];

export default function CompaniesPage() {
    return (
        <div>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Gerenciar Empresas</h1>
                    <p className="text-gray-500">Múltiplos CNPJs em um só lugar</p>
                </div>
                <Button>
                    <Plus size={18} className="mr-2" />
                    Nova Empresa
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50 text-sm font-medium text-gray-500">
                                <th className="p-4 pl-6">Empresa</th>
                                <th className="p-4">CNPJ</th>
                                <th className="p-4">Total Arquivos</th>
                                <th className="p-4">Status</th>
                                <th className="p-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {companies.map((company) => (
                                <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                                <Building2 size={20} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{company.name}</p>
                                                <p className="text-xs text-gray-500">{company.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-600 font-mono">{company.cnpj}</td>
                                    <td className="p-4 text-sm text-gray-900 font-medium">{company.files.toLocaleString()}</td>
                                    <td className="p-4">
                                        <Badge variant={company.status === 'active' ? 'success' : company.status === 'warning' ? 'warning' : 'neutral'}>
                                            {company.status === 'active' ? 'Ativo' : company.status === 'warning' ? 'Atenção' : 'Inativo'}
                                        </Badge>
                                    </td>
                                    <td className="p-4 text-right pr-6">
                                        <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
