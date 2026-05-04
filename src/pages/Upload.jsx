import { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Upload, FileText, X, Shield, FileQuestion, FileType, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

export default function UploadPage() {
    const [activeTab, setActiveTab] = useState('import');
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const newFiles = Array.from(e.dataTransfer.files || []).map(file => ({
            id: Math.random().toString(36).substr(2, 9),
            name: file.name,
            size: (file.size / 1024).toFixed(0) + ' KB',
            status: 'pending',
            progress: 0
        }));

        setFiles(prev => [...prev, ...newFiles]);
    };

    const startProcessing = () => {
        setIsProcessing(true);
        setFiles(current => current.map(f => ({ ...f, status: 'uploading', progress: 10 })));

        setTimeout(() => {
            setFiles(current => current.map(f => ({ ...f, status: 'processing', progress: 45 })));
        }, 1500);

        setTimeout(() => {
            setFiles(current => current.map(f => ({ ...f, status: 'success', progress: 100 })));
            setIsProcessing(false);
        }, 3500);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload de Arquivos</h1>
                <p className="text-gray-500">Gerencie a importação e conversão dos seus documentos fiscais.</p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
                <button
                    className={clsx(
                        "px-6 py-3 font-medium text-sm transition-colors relative",
                        activeTab === 'import' ? "text-indigo-600" : "text-gray-500 hover:text-gray-700"
                    )}
                    onClick={() => setActiveTab('import')}
                >
                    Importar Arquivos
                    {activeTab === 'import' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full" />
                    )}
                </button>
                <button
                    className={clsx(
                        "px-6 py-3 font-medium text-sm transition-colors relative",
                        activeTab === 'manual' ? "text-indigo-600" : "text-gray-500 hover:text-gray-700"
                    )}
                    onClick={() => setActiveTab('manual')}
                >
                    Entrada Manual
                    {activeTab === 'manual' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-t-full" />
                    )}
                </button>
            </div>

            {activeTab === 'import' ? (
                <div className="space-y-8">
                    {/* Main Upload Area */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-8">
                            <div
                                className={clsx(
                                    "border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer group",
                                    isDragging ? "border-indigo-500 bg-indigo-50/50" : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50/50"
                                )}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('fileInput').click()}
                            >
                                <input type="file" id="fileInput" className="hidden" multiple onChange={(e) => {
                                    const newFiles = Array.from(e.target.files || []).map(file => ({
                                        id: Math.random().toString(36).substr(2, 9),
                                        name: file.name,
                                        size: (file.size / 1024).toFixed(0) + ' KB',
                                        status: 'pending',
                                        progress: 0
                                    }));
                                    setFiles(prev => [...prev, ...newFiles]);
                                }} />

                                <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Upload strokeWidth={1.5} size={40} />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Arraste seus arquivos para cá</h3>
                                <p className="text-gray-500 mb-6">ou clique para selecionar do computador</p>
                                <Button variant="secondary" className="pointer-events-none">
                                    Selecionar Arquivos
                                </Button>
                                <p className="text-xs text-gray-400 mt-4">Suporta múltiplos arquivos PDF (Max 50MB por arquivo)</p>
                            </div>
                        </div>

                        {/* File List if not empty */}
                        {files.length > 0 && (
                            <div className="border-t border-gray-200 bg-gray-50/50 p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="text-sm font-semibold text-gray-900">Arquivos Selecionados ({files.length})</h4>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => setFiles([])} disabled={isProcessing}>Limpar</Button>
                                        <Button size="sm" onClick={startProcessing} isLoading={isProcessing} disabled={isProcessing}>Inicar Processamento</Button>
                                    </div>
                                </div>
                                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                                    {files.map(file => (
                                        <div key={file.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex items-center gap-3">
                                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded">
                                                <FileText size={18} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="font-medium text-gray-700 truncate">{file.name}</span>
                                                    <span className="text-gray-500">{file.size}</span>
                                                </div>
                                                <ProgressBar value={file.progress} variant={file.status === 'error' ? 'error' : file.status === 'success' ? 'success' : 'primary'} className="h-1" />
                                            </div>
                                            <button className="text-gray-400 hover:text-red-500 p-1" onClick={() => setFiles(files.filter(f => f.id !== file.id))}>
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Info Sections mimicking reference */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="bg-transparent shadow-none border-0 md:border md:shadow-sm md:bg-white">
                            <CardContent className="p-0 md:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                                        <FileQuestion size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Onde encontrar?</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">
                                            Os arquivos podem ser baixados diretamente do portal da prefeitura ou do seu sistema ERP atual.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-transparent shadow-none border-0 md:border md:shadow-sm md:bg-white">
                            <CardContent className="p-0 md:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-green-50 text-green-600 rounded-lg shrink-0">
                                        <FileType size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Formatos aceitos</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">
                                            Suportamos arquivos PDF de notas fiscais de serviço e XMLs padrão ABRASF.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-transparent shadow-none border-0 md:border md:shadow-sm md:bg-white">
                            <CardContent className="p-0 md:p-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg shrink-0">
                                        <Shield size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Segurança</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">
                                            Seus dados são processados em ambiente seguro e criptografado de ponta a ponta.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500">
                    <p>Funcionalidade de entrada manual em desenvolvimento.</p>
                </div>
            )}
        </div>
    );
}
