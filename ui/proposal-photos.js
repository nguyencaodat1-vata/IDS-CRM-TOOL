// Shared by the Sale form and the proposal review workspace.
window.IDSProposalPhotos = (() => {
  const maxPhotos = 6;
  const maxBytes = 2000000;
  const maxSide = 1920;

  async function prepareOne(source) {
    if (!(source instanceof Blob) || !source.size) {
      throw new Error('Tệp ảnh trống. Vui lòng chọn lại ảnh.');
    }
    const picture = new Image();
    const url = URL.createObjectURL(source);
    const canvas = document.createElement('canvas');
    try {
      await new Promise((resolve, reject) => {
        picture.onload = resolve;
        picture.onerror = () => reject(new Error('Thiết bị không đọc được ảnh này. Hãy chọn ảnh JPEG, PNG hoặc WebP.'));
        picture.src = url;
      });
      if (!picture.naturalWidth || !picture.naturalHeight) throw new Error('Ảnh không có kích thước hợp lệ.');
      let scale = Math.min(1, maxSide / Math.max(picture.naturalWidth, picture.naturalHeight));
      for (let attempt = 0; attempt < 4; attempt++) {
        canvas.width = Math.max(1, Math.round(picture.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(picture.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Chưa xử lý được ảnh. Vui lòng chọn lại ảnh hoặc tải lại trang.');
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(picture, 0, 0, canvas.width, canvas.height);
        const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.86));
        if (jpeg && jpeg.type === 'image/jpeg' && jpeg.size > 0 && jpeg.size <= maxBytes) {
          const stem = (source.name || 'anh-mo-diem').replace(/\.[^.]+$/, '') || 'anh-mo-diem';
          return new File([jpeg], stem + '.jpg', {type: 'image/jpeg'});
        }
        scale *= 0.72;
      }
      throw new Error('Không thể tạo ảnh JPEG dưới 2 MB. Vui lòng chọn ảnh có kích thước nhỏ hơn.');
    } finally {
      picture.onload = picture.onerror = null;
      URL.revokeObjectURL(url);
      canvas.width = canvas.height = 0;
    }
  }

  async function prepare(files, remaining = maxPhotos) {
    const selection = Array.from(files || []);
    if (selection.length > Math.min(maxPhotos, Math.max(0, remaining))) {
      throw new Error('Mỗi đề xuất có tối đa 6 ảnh. Hãy giảm số ảnh đã chọn.');
    }
    const output = [];
    for (const file of selection) output.push(await prepareOne(file));
    return output;
  }
  return {prepare};
})();
