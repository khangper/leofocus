const STORAGE_KEY = 'leo_focus_mock_db';

export const exportBackup = () => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    alert('Không có dữ liệu để sao lưu!');
    return;
  }

  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `leo-focus-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();

  URL.revokeObjectURL(url);
};

export const importBackup = (file: File): Promise<void> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result as string);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
        resolve();
      } catch (err) {
        reject('File không hợp lệ');
      }
    };

    reader.readAsText(file);
  });
};
