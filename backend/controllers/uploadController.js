import xlsx from 'xlsx';
import fs from 'fs';

export const uploadExcel = (req, res) => {
  const file = req.file;
  const workbook = xlsx.readFile(file.path);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = xlsx.utils.sheet_to_json(sheet);

  fs.unlinkSync(file.path); // Delete file after parsing

  res.json({ data });
};
