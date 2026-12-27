const $ = id => document.getElementById(id);

$('go').onclick = async () => {
  const text = $('text').value.trim();
  $('image').hidden = $('save').hidden = true;
  $('status').textContent = '';
  if (!text) return ($('status').textContent = 'Type some text or a link first.');
  try {
    $('image').src = $('save').href = await window.qr.make(text);
    $('image').hidden = $('save').hidden = false;
  } catch {
    $('status').textContent = 'That text is too long for a QR code. Shorten it.';
  }
};
