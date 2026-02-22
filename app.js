
const display = document.querySelector('.h2');
const buttons = document.querySelectorAll('.znak');
const reset = document.querySelector('.zanovo');

let expression = '';

display.textContent = '0';

reset.addEventListener('click', () => {
    expression = '';
    display.textContent = '0';
});
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        let value = btn.textContent.trim();

        if (value === 'x') {
        value = '*';
        }


        switch (value) {

        case 'AC':
            expression = '';
            display.textContent = '0';
            break;

        case '=':
            try {
            expression = eval(expression).toString();
            display.textContent = expression;
            } catch {
            expression = '';
            display.textContent = 'Error';
            }
            break;

        case '+/-':
            if (expression) {
            expression = (eval(expression) * -1).toString();
            display.textContent = expression;
            }
            break;

        case '%':
            if (expression) {
            expression = (eval(expression) / 100).toString();
            display.textContent = expression;
            }
            break;

        default:
            expression += value;
            display.textContent = expression;
        }
  });
});