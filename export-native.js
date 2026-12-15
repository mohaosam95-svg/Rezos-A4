import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.exportarArchivoAndroid = async function(blob, nombre, tipo) {
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  await Filesystem.writeFile({
    path: nombre,
    data: base64,
    directory: Directory.Cache,
    recursive: true
  });

  const archivo = await Filesystem.getUri({
    path: nombre,
    directory: Directory.Cache
  });

  return Share.share({
    title: 'Calendario de Rezos A4',
    text: 'Calendario mensual de horarios de rezo',
    url: archivo.uri,
    dialogTitle: 'Guardar o compartir archivo'
  });
};
