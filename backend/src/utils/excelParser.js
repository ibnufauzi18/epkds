const xlsx = require('xlsx');

const parseExcelFile = (buffer) => {
    const workbook = xlsx.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    // Expected format: | Name | KPI | Target | Actual | Period |
    // Sometimes 'Name' might actually just be an identifier (like ID or exact name), 
    // assuming Name is exact Employee string or we could parse Email/ID. 
    // For simplicity of TSD:
    const data = xlsx.utils.sheet_to_json(sheet);
    return data;
};

module.exports = {
    parseExcelFile
};
