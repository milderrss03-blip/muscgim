import { WorkoutDay } from './types';

export const INITIAL_ROUTINE: WorkoutDay[] = [
  {
    id: 'lunes',
    title: 'LUNES – FUERZA',
    exercises: [
      { id: 'l1', name: 'Sentadilla con mancuernas', sets: 4, reps: '8-10', completed: false, category: 'Tren Inferior' },
      { id: 'l2', name: 'Peso muerto rumano', sets: 4, reps: '8-10', completed: false, category: 'Tren Inferior' },
      { id: 'l3', name: 'Zancadas', sets: 3, reps: '10', completed: false, category: 'Tren Inferior' },
      { id: 'l4', name: 'Flexiones', sets: 3, reps: 'Al fallo', completed: false, category: 'Tren Superior' },
      { id: 'l5', name: 'Remo con barra', sets: 4, reps: '8-10', completed: false, category: 'Tren Superior' },
      { id: 'l6', name: 'Press hombro', sets: 3, reps: '10', completed: false, category: 'Tren Superior' },
      { id: 'l7', name: 'Curl bíceps', sets: 3, reps: '10', completed: false, category: 'Tren Superior' },
    ],
  },
  {
    id: 'martes',
    title: 'MARTES – ESPALDA + PANTORRILLA',
    exercises: [
      { id: 'm1', name: 'Remo con barra', sets: 4, reps: '8-10', completed: false, category: 'Tren Superior' },
      { id: 'm2', name: 'Remo con mancuerna', sets: 3, reps: '10', completed: false, category: 'Tren Superior' },
      { id: 'm3', name: 'Peso muerto', sets: 3, reps: '8-10', completed: false, category: 'Tren Superior' },
      { id: 'm4', name: 'Elevación de talones', sets: 4, reps: '15', completed: false, category: 'Tren Inferior' },
      { id: 'm5', name: 'Elevación a una pierna', sets: 3, reps: '12', completed: false, category: 'Tren Inferior' },
      { id: 'm6', name: 'Elevación sentado', sets: 3, reps: '15', completed: false, category: 'Tren Inferior' },
    ],
  },
  {
    id: 'miercoles',
    title: 'MIÉRCOLES – VOLUMEN',
    exercises: [
      { id: 'mi1', name: 'Sentadilla lenta', sets: 4, reps: '12', completed: false, category: 'Tren Inferior' },
      { id: 'mi2', name: 'Peso muerto pausa', sets: 3, reps: '10', completed: false, category: 'Tren Inferior' },
      { id: 'mi3', name: 'Elevación talones', sets: 4, reps: '15', completed: false, category: 'Tren Inferior' },
      { id: 'mi4', name: 'Flexiones pies elevados', sets: 3, reps: 'Al fallo', completed: false, category: 'Tren Superior' },
      { id: 'mi5', name: 'Remo barra', sets: 3, reps: '10-12', completed: false, category: 'Tren Superior' },
      { id: 'mi6', name: 'Remo mancuerna', sets: 4, reps: '10', completed: false, category: 'Tren Superior' },
      { id: 'mi7', name: 'Fondos', sets: 3, reps: 'Al fallo', completed: false, category: 'Tren Superior' },
    ],
  },
  {
    id: 'jueves',
    title: 'JUEVES – DESCANSO ACTIVO',
    exercises: [],
  },
  {
    id: 'viernes',
    title: 'VIERNES – INTENSIDAD',
    exercises: [
      { id: 'v1', name: 'Sentadilla búlgara', sets: 3, reps: '10', completed: false, category: 'Tren Inferior' },
      { id: 'v2', name: 'Peso muerto rumano', sets: 3, reps: '12', completed: false, category: 'Tren Inferior' },
      { id: 'v3', name: 'Saltos explosivos', sets: 3, reps: '12', completed: false, category: 'Tren Inferior' },
      { id: 'v4', name: 'Flexiones cerradas', sets: 3, reps: 'Al fallo', completed: false, category: 'Tren Superior' },
      { id: 'v5', name: 'Remo barra', sets: 4, reps: '6-8', completed: false, category: 'Tren Superior' },
      { id: 'v6', name: 'Press pecho', sets: 3, reps: '10', completed: false, category: 'Tren Superior' },
      { id: 'v7', name: 'Elevaciones laterales', sets: 3, reps: '12', completed: false, category: 'Tren Superior' },
    ],
  },
  {
    id: 'sabado',
    title: 'SÁBADO – REFUERZO',
    exercises: [
      { id: 's1', name: 'Remo barra', sets: 4, reps: '8-10', completed: false, category: 'Tren Superior' },
      { id: 's2', name: 'Remo mancuerna', sets: 3, reps: '10', completed: false, category: 'Tren Superior' },
      { id: 's3', name: 'Peso muerto', sets: 3, reps: '8-10', completed: false, category: 'Tren Superior' },
      { id: 's4', name: 'Elevación talones', sets: 4, reps: '15', completed: false, category: 'Tren Inferior' },
      { id: 's5', name: 'Elevación a una pierna', sets: 3, reps: '12', completed: false, category: 'Tren Inferior' },
      { id: 's6', name: 'Elevación sentado', sets: 3, reps: '15', completed: false, category: 'Tren Inferior' },
    ],
  },
  {
    id: 'domingo',
    title: 'DOMINGO – DESCANSO TOTAL',
    exercises: [],
  },
];
