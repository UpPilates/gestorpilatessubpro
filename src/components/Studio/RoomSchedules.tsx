import React, { useState, useEffect, useMemo } from 'react';
import { useRooms, useOperatingHours } from '../../hooks/useSupabase';
import { Loader2, Clock, Save } from 'lucide-react';
import Button from '../UI/Button';

const daysOfWeek = [
  { id: 1, name: 'Seg' },
  { id: 2, name: 'Ter' },
  { id: 3, name: 'Qua' },
  { id: 4, name: 'Qui' },
  { id: 5, name: 'Sex' },
  { id: 6, name: 'Sáb' },
  { id: 0, name: 'Dom' },
];

const timeSlots = Array.from({ length: 15 }, (_, i) => `${(i + 7).toString().padStart(2, '0')}:00`);

// Sub-component to manage a single room's schedule
const RoomScheduleEditor = ({ room, operatingHours, addOperatingHour, deleteOperatingHour, refetch }: any) => {
  const [localSlots, setLocalSlots] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const initialSlots = useMemo(() => {
    const set = new Set<string>();
    operatingHours.forEach((hour: any) => {
      set.add(`${hour.day_of_week}-${hour.start_time}`);
    });
    return set;
  }, [operatingHours]);

  useEffect(() => {
    setLocalSlots(initialSlots);
  }, [initialSlots]);

  const handleToggleTime = (dayOfWeek: number, startTime: string) => {
    const key = `${dayOfWeek}-${startTime}`;
    setLocalSlots(prev => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setFeedback('');
    const toAdd: any[] = [];
    const toDelete: any[] = [];

    // Find slots to add
    localSlots.forEach(slotKey => {
      if (!initialSlots.has(slotKey)) {
        const [day, time] = slotKey.split('-');
        const endTime = `${(parseInt(time.split(':')[0]) + 1).toString().padStart(2, '0')}:00`;
        toAdd.push({
          room_id: room.id,
          day_of_week: parseInt(day),
          start_time: time,
          end_time: endTime,
        });
      }
    });

    // Find slots to delete
    initialSlots.forEach(slotKey => {
      if (!localSlots.has(slotKey)) {
        const [day, time] = slotKey.split('-');
        const hourToDelete = operatingHours.find((h: any) => 
          h.day_of_week === parseInt(day) && h.start_time === time
        );
        if (hourToDelete) {
          toDelete.push(deleteOperatingHour(hourToDelete.id));
        }
      }
    });
    
    try {
      const addPromises = toAdd.map(slot => addOperatingHour(slot));
      await Promise.all([...addPromises, ...toDelete]);
      setFeedback('Horários salvos com sucesso!');
      refetch(); // Refetch all hours to update the parent state and re-sync initialSlots
    } catch (err) {
      setFeedback('Erro ao salvar horários.');
      console.error(err);
    } finally {
      setIsSaving(false);
      setTimeout(() => setFeedback(''), 3000);
    }
  };
  
  const hasChanges = localSlots.size !== initialSlots.size || ![...localSlots].every(slot => initialSlots.has(slot));

  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{room.name}</h3>
        <div className="flex items-center space-x-3">
          {feedback && <p className="text-sm text-green-600">{feedback}</p>}
          <Button onClick={handleSave} disabled={isSaving || !hasChanges} size="sm">
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
            Salvar Horários
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="p-2 border border-gray-200 bg-gray-50 text-sm font-medium text-gray-600 w-24">Horário</th>
              {daysOfWeek.map(day => (
                <th key={day.id} className="p-2 border border-gray-200 bg-gray-50 text-sm font-medium text-gray-600">{day.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map(time => (
              <tr key={time}>
                <td className="p-2 border border-gray-200 text-center text-sm text-gray-700 bg-gray-50">{time}</td>
                {daysOfWeek.map(day => {
                  const key = `${day.id}-${time}`;
                  const isChecked = localSlots.has(key);
                  return (
                    <td key={day.id} className="p-0 border border-gray-200 text-center">
                      <label className="w-full h-full flex items-center justify-center p-2 cursor-pointer hover:bg-blue-50">
                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer disabled:opacity-50"
                          checked={isChecked}
                          disabled={isSaving}
                          onChange={() => handleToggleTime(day.id, time)}
                        />
                      </label>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


const RoomSchedules: React.FC = () => {
  const { rooms, loading: roomsLoading, error: roomsError } = useRooms();
  const { operatingHours, loading: hoursLoading, error: hoursError, addOperatingHour, deleteOperatingHour, refetch } = useOperatingHours();

  const isLoading = roomsLoading || hoursLoading;
  const error = roomsError || hoursError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500">Erro ao carregar dados: {error}</p>;
  }

  return (
    <div className="space-y-8">
      {rooms.length === 0 ? (
         <div className="text-center py-8 text-gray-500">
            <Clock className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>Nenhuma sala cadastrada.</p>
            <p className="text-sm">Cadastre uma sala primeiro para definir os horários.</p>
          </div>
      ) : rooms.map(room => (
        <RoomScheduleEditor 
          key={room.id}
          room={room}
          operatingHours={operatingHours.filter(h => h.room_id === room.id)}
          addOperatingHour={addOperatingHour}
          deleteOperatingHour={deleteOperatingHour}
          refetch={refetch}
        />
      ))}
    </div>
  );
};

export default RoomSchedules;
