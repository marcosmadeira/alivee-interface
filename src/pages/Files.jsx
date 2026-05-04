import { Card, CardContent } from '../components/ui/Card';
import { Search } from 'lucide-react';

export default function FilesPage() {
    return (
        <div>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Arquivos & XMLs</h1>
                    <p className="text-gray-500">Consulte e baixe todos os arquivos processados</p>
                </div>
            </div>

            <Card className="mb-6">
                <CardContent className="flex gap-4">
                    <div className="flex-1 relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Buscar por nome, data ou valor..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-indigo-500" />
                    </div>
                    <select className="border border-gray-200 rounded-md px-4 py-2 bg-white">
                        <option>Todos os Status</option>
                        <option>Sucesso</option>
                        <option>Erro</option>
                    </select>
                </CardContent>
            </Card>

            <div className="text-center py-20 text-gray-400 bg-white rounded-lg border border-dashed border-gray-200">
                <p>Nenhum filtro aplicado ou lista vazia.</p>
            </div>
        </div>
    );
}
