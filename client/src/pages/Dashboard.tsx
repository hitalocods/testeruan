import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import type { Cobranca } from '@/lib/types';
import { formatarMoeda, formatarData, diasRestantes, determinarStatus } from '@/lib/calculos';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LogOut, Plus, Trash2, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import FormularioCobranca from '@/components/FormularioCobranca';
import { toast } from 'sonner';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [cobrancas, setCobrancas] = useState<Cobranca[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'cobrancas'), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Cobranca[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Cobranca);
      });
      // Ordenar por data de vencimento
      data.sort((a, b) => new Date(a.dataVencimento).getTime() - new Date(b.dataVencimento).getTime());
      setCobrancas(data);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'cobrancas', id));
      toast.success('Cobrança deletada com sucesso');
    } catch (error) {
      toast.error('Erro ao deletar cobrança');
    }
  };

  const handleMarkAsPaid = async (id: string) => {
    try {
      await updateDoc(doc(db, 'cobrancas', id), {
        status: 'pago',
        atualizadoEm: new Date().toISOString(),
      });
      toast.success('Cobrança marcada como paga');
    } catch (error) {
      toast.error('Erro ao atualizar cobrança');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Desconectado com sucesso');
    } catch (error) {
      toast.error('Erro ao desconectar');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pago':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'vencido':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pago':
        return 'border-l-green-600 bg-green-50';
      case 'vencido':
        return 'border-l-red-600 bg-red-50';
      default:
        return 'border-l-blue-600 bg-blue-50';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pago':
        return 'Pago';
      case 'vencido':
        return 'Vencido';
      default:
        return 'Ativo';
    }
  };

  const totalAtivo = cobrancas
    .filter((c) => c.status === 'ativo')
    .reduce((sum, c) => sum + c.valorComJuros, 0);

  const totalVencido = cobrancas
    .filter((c) => c.status === 'vencido')
    .reduce((sum, c) => sum + c.valorComJuros, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Juros App</h1>
            <p className="text-sm text-slate-600 mt-1">Gerenciador de Cobranças</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="gap-2 text-slate-700 border-slate-200 hover:bg-slate-50"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Total Ativo</p>
                <p className="text-2xl font-bold text-blue-600">{formatarMoeda(totalAtivo)}</p>
                <p className="text-xs text-slate-500">{cobrancas.filter((c) => c.status === 'ativo').length} cobranças</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Total Vencido</p>
                <p className="text-2xl font-bold text-red-600">{formatarMoeda(totalVencido)}</p>
                <p className="text-xs text-slate-500">{cobrancas.filter((c) => c.status === 'vencido').length} cobranças</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-600">Total Pago</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatarMoeda(cobrancas.filter((c) => c.status === 'pago').reduce((sum, c) => sum + c.valorComJuros, 0))}
                </p>
                <p className="text-xs text-slate-500">{cobrancas.filter((c) => c.status === 'pago').length} cobranças</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Button */}
        <div className="mb-6">
          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                <Plus className="w-4 h-4" />
                Nova Cobrança
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Adicionar Nova Cobrança</DialogTitle>
              </DialogHeader>
              <FormularioCobranca onSuccess={() => setOpenDialog(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Cobrancas List */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-600">Carregando cobranças...</p>
          </div>
        ) : cobrancas.length === 0 ? (
          <Card className="border-0 shadow-md">
            <CardContent className="py-12 text-center">
              <p className="text-slate-600 mb-4">Nenhuma cobrança cadastrada ainda</p>
              <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="w-4 h-4" />
                    Criar Primeira Cobrança
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Adicionar Nova Cobrança</DialogTitle>
                  </DialogHeader>
                  <FormularioCobranca onSuccess={() => setOpenDialog(false)} />
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {cobrancas.map((cobranca) => (
              <Card key={cobranca.id} className={`border-l-4 border-0 shadow-md transition-all hover:shadow-lg ${getStatusColor(cobranca.status)}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(cobranca.status)}
                        <div>
                          <h3 className="font-bold text-slate-900 text-lg">{cobranca.nome}</h3>
                          <p className="text-xs text-slate-600">
                            <span className="inline-block bg-slate-200 px-2 py-1 rounded mr-2">
                              {getStatusLabel(cobranca.status)}
                            </span>
                            Taxa: {cobranca.taxaJuros}%
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-600">Pegou em</p>
                          <p className="font-semibold text-slate-900">{formatarData(cobranca.dataPegou)}</p>
                        </div>
                        <div>
                          <p className="text-slate-600">Vence em</p>
                          <p className="font-semibold text-slate-900">{formatarData(cobranca.dataVencimento)}</p>
                          {cobranca.status === 'ativo' && (
                            <p className="text-xs text-blue-600 mt-1">
                              {diasRestantes(new Date(cobranca.dataVencimento))} dias restantes
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                        <div>
                          <p className="text-xs text-slate-600">Valor Original</p>
                          <p className="font-semibold text-slate-900">{formatarMoeda(cobranca.valorOriginal)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600">Juros</p>
                          <p className="font-semibold text-slate-900">
                            {formatarMoeda(cobranca.valorComJuros - cobranca.valorOriginal)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600">Total</p>
                          <p className="font-bold text-lg text-blue-600">{formatarMoeda(cobranca.valorComJuros)}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      {cobranca.status !== 'pago' && (
                        <Button
                          onClick={() => handleMarkAsPaid(cobranca.id)}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        onClick={() => handleDelete(cobranca.id)}
                        size="sm"
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
