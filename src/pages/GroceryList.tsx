import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn, formatDate } from '@/lib/utils';

const itemSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  unit: z.string().min(1, 'Unit is required'),
  category: z.string().min(1, 'Category is required'),
});

type ItemFormValues = z.infer<typeof itemSchema>;

const GroceryList = () => {
  const [isAdding, setIsAdding] = useState(false);
  const queryClient = useQueryClient();
  
  const { data: items, isLoading } = useQuery({
    queryKey: ['grocery-items'],
    queryFn: api.getItems
  });

  const createMutation = useMutation({
    mutationFn: api.addItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['grocery-items'] });
      setIsAdding(false);
      reset();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: api.deleteItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['grocery-items'] });
    }
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      quantity: 1,
      unit: 'pcs',
      category: 'General'
    }
  });

  const onSubmit = (data: ItemFormValues) => {
    createMutation.mutate({
      ...data,
      status: 'in-stock',
      lastPurchased: new Date().toISOString()
    });
  };

  if (isLoading) return <div>Loading list...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Grocery List</h1>
        <Button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      {isAdding && (
        <Card className="bg-gray-50">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-5 items-end">
              <div className="md:col-span-2">
                <Input placeholder="Item Name" {...register('name')} error={errors.name?.message} />
              </div>
              <div>
                <Input type="number" placeholder="Qty" {...register('quantity', { valueAsNumber: true })} error={errors.quantity?.message} />
              </div>
              <div>
                <Input placeholder="Unit" {...register('unit')} error={errors.unit?.message} />
              </div>
              <div className="flex gap-2">
                <Button type="submit" isLoading={createMutation.isPending}>Save</Button>
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {items?.map((item) => (
          <Card key={item.id} className="overflow-hidden transition-shadow hover:shadow-md">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-3 w-3 rounded-full",
                  item.status === 'in-stock' ? "bg-green-500" :
                  item.status === 'low' ? "bg-yellow-500" : "bg-red-500"
                )} />
                <div>
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    {item.quantity} {item.unit} â¢ {item.category} â¢ Last bought: {formatDate(item.lastPurchased)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Edit2 className="h-4 w-4 text-gray-500" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => deleteMutation.mutate(item.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {items?.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No items in your list. Add some groceries to get started!
          </div>
        )}
      </div>
    </div>
  );
};

export default GroceryList;