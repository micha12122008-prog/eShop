export function validateProduct(data) {
  for (const key in data) {
    if (data[key] === '' && ['title', 'description', 'price', 'stock', 'brand', 'category', 'picture'].includes(key)) {
      alert('Заповніть усі обов’язкові поля!');
      return false;
    }
  }

  data.price = parseInt(data.price);
  data.discount = parseInt(data.discount) || 0;
  data.stock = parseInt(data.stock);

  if (data.price <= 0) {
    alert('Ціна повинна бути більшою за 0!');
    return false;
  }
  if (data.discount < 0) {
    alert('Знижка не може бути від’ємною!');
    return false;
  }
  if (data.discount > data.price) {
    alert('Знижка не може перевищувати ціну!');
    return false;
  }
  if (data.stock < 0) {
    alert('Кількість товару не може бути від’ємною!');
    return false;
  }

  return true;
}
