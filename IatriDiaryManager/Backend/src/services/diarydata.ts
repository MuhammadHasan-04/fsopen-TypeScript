import z from 'zod';
import diaries from '../data/entries';

import {NonSensitiveDiaryEntry, DiaryEntry,Visibility,Weather ,NewDiaryEntry } from '../types';



const getEntries = (): DiaryEntry[] => {
  return diaries;
};



const getNonSensitive = (): NonSensitiveDiaryEntry[] => {
  return diaries.map(({ id, date, weather, visibility }) => ({
    id,
    date,
    weather,
    visibility,
  }));
};

const getByid=(id:number): DiaryEntry | undefined=>{
const find= diaries.find(d=> d.id === id);
return find;
};


const addNew = (entry:NewDiaryEntry): DiaryEntry => {
   const newDiary: DiaryEntry = {
    id: diaries.length + 1,
    ...entry
  };
  diaries.push(newDiary);
  return newDiary;
};

export const toNewDiaryEntry = (object: unknown): NewDiaryEntry => {
  if ( !object || typeof object !== 'object' ) {
    throw new Error('Incorrect or missing data');
  }

  if ('comment' in object && 'date' in object && 'weather' in object && 'visibility' in object)  {
    const newEntry: NewDiaryEntry = {
       weather: z.nativeEnum(Weather).parse(object.weather),
      visibility: z.nativeEnum(Visibility).parse(object.visibility),
      date: z.string().date().parse(object.date),
      comment: z.string().parse(object.comment)
    };

    return newEntry;
  }

  throw new Error('Incorrect data: some fields are missing');
};


export default {
  getEntries,
  getNonSensitive,
  getByid,
  addNew
};

