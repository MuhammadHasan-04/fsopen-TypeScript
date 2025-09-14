import express from 'express';
import diaryService from '../services/diarydata';
import { newEntrySchema} from '../types';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(diaryService.getNonSensitive());
});

router.get('/:id', (req, res) => {
  const diary = diaryService.getByid(Number(req.params.id));
    if (!diary) {
    return res.sendStatus(404);  
  }
  return res.json(diary); 
});

// router.post('/', (req, res) => {
//   const { weather, visibility, date, comment } = req.body as NewDiaryEntry;

//   if (!weather || !visibility || !date || !comment) {
//     return res.status(400).json({ error: 'Missing fields' });
//   }

//   const addedEntry = diaryService.addNew(weather, visibility, date, comment);
//  return   res.json(addedEntry);
// });

router.post('/', (req, res) => {
  try {
    const parsedEntry = newEntrySchema.parse(req.body);

    const addedEntry = diaryService.addNew(parsedEntry);

    return res.status(201).json(addedEntry);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({ error: error.message });
    }
    return res.status(400).json({ error: 'Invalid request' });
  }
});

export default router;
