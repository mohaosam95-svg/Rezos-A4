import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';

window.exportarArchivoAndroid = async function(blob, nombre, tipo) {
  // En la web dejamos que index.html descargue el archivo normalmente.
  if (!Capacitor.isNativePlatform()) {
    return false;
  }

  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  // Guardar el archivo en Documentos del dispositivo.
  await Filesystem.writeFile({
    path: nombre,
    data: base64,
    directory: Directory.Documents,
    recursive: true
  });

  return true;
};
