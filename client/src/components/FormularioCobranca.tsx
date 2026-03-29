import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { calcularJuros, determinarStatus } from '@/lib/calculos';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface FormularioCobrancaProps {
  onSuccess: () => void;
}

export default function FormularioCobranca({ onSuccess }: FormularioCobrancaProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    dataPegou: '',
    dataVencimento: '',
    valorOriginal: '',
    taxaJuros: '20',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error('Usuário não autenticado');
      return;
    }

    // Validações
    if (!formData.nome.trim()) {
      toast.error('Nome é obrigatório');
      return;
    }

    if (!formData.dataPegou || !formData.dataVencimento) {
      toast.error('Datas são obrigatórias');
      return;
    }

    if (!formData.valorOriginal || parseFloat(formData.valorOriginal) <= 0) {
      toast.error('Valor deve ser maior que zero');
      return;
    }

    const taxaJuros = parseFloat(formData.taxaJuros) || 20;
    if (taxaJuros < 20) {
      toast.error('Taxa mínima de juros é 20%');
      return;
    }

    setLoading(true);

    try {
      const dataPegou = new Date(formData.dataPegou);
      const dataVencimento = new Date(formData.dataVencimento);
      const valorOriginal = parseFloat(formData.valorOriginal);

      // Calcular juros
      const calculo = calcularJuros(valorOriginal, taxaJuros, dataPegou, dataVencimento);
      const status = determinarStatus(dataVencimento);

      // Salvar no Firestore
      await addDoc(collection(db, 'cobrancas'), {
        userId: user.uid,
        nome: formData.nome.trim(),
        dataPegou: dataPegou.toISOString(),
        dataVencimento: dataVencimento.toISOString(),
        valorOriginal: valorOriginal,
        taxaJuros: calculo.taxaJuros,
        valorComJuros: calculo.valorComJuros,
        status: status,
        criadoEm: new Date().toISOString(),
        atualizadoEm: new Date().toISOString(),
      });

      toast.success('Cobrança adicionada com sucesso!');
      setFormData({
        nome: '',
        dataPegou: '',
        dataVencimento: '',
        valorOriginal: '',
        taxaJuros: '20',
      });
      onSuccess();
    } catch (error: any) {
      console.error('Erro ao adicionar cobrança:', error);
      toast.error('Erro ao adicionar cobrança');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="nome" className="text-sm font-medium text-slate-700">
          Nome da Pessoa
        </label>
        <Input
          id="nome"
          name="nome"
          placeholder="João Silva"
          value={formData.nome}
          onChange={handleChange}
          disabled={loading}
          className="border-slate-200"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="dataPegou" className="text-sm font-medium text-slate-700">
            Data que Pegou
          </label>
          <Input
            id="dataPegou"
            name="dataPegou"
            type="date"
            value={formData.dataPegou}
            onChange={handleChange}
            disabled={loading}
            className="border-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="dataVencimento" className="text-sm font-medium text-slate-700">
            Data de Vencimento
          </label>
          <Input
            id="dataVencimento"
            name="dataVencimento"
            type="date"
            value={formData.dataVencimento}
            onChange={handleChange}
            disabled={loading}
            className="border-slate-200"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="valorOriginal" className="text-sm font-medium text-slate-700">
            Valor (R$)
          </label>
          <Input
            id="valorOriginal"
            name="valorOriginal"
            type="number"
            placeholder="1000.00"
            step="0.01"
            value={formData.valorOriginal}
            onChange={handleChange}
            disabled={loading}
            className="border-slate-200"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="taxaJuros" className="text-sm font-medium text-slate-700">
            Taxa de Juros (%)
          </label>
          <Input
            id="taxaJuros"
            name="taxaJuros"
            type="number"
            placeholder="20"
            min="20"
            step="1"
            value={formData.taxaJuros}
            onChange={handleChange}
            disabled={loading}
            className="border-slate-200"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Adicionando...
          </>
        ) : (
          'Adicionar Cobrança'
        )}
      </Button>
    </form>
  );
}
