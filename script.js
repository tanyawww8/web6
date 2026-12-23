const numberPattern = /^[0-9]+$/;

function getSelectedService() {
    return document.querySelector("input[name='service']:checked");
}

function showError(message) {
    const error = document.getElementById("error");
    const result = document.getElementById("result");
    result.textContent = "";
    error.textContent = message;
}

function showResult(unitPrice, total) {
    const error = document.getElementById("error");
    const result = document.getElementById("result");
    error.textContent = "";
    result.textContent = "Цена за лист: " + unitPrice + " ₽. " +
            "Стоимость услуги: " + total.toLocaleString("ru-RU") + " ₽";
}

function updateVisibility() {
    const service = getSelectedService();
    const optionBlock = document.getElementById("option-block");
    const propertyBlock = document.getElementById("property-block");
    optionBlock.hidden = (service.value !== "2");
    propertyBlock.hidden = (service.value !== "3");
}

function getUnitPrice() {
    const service = getSelectedService();
    const select = document.getElementById("option");
    const checkbox = document.getElementById("property");
    let price = parseInt(service.dataset.price, 10);
    if (service.value === "2") {
        price += parseInt(
            select.options[select.selectedIndex].dataset.price,
            10
        );
    }
    if (service.value === "3" && checkbox.checked) {
        price += parseInt(checkbox.dataset.price, 10);
    }
    return price;
}

function recalculate() {
    const text = document.getElementById("quantity").value.trim();
    if (text === "") {
        showError("Введите количество листов.");
        return;
    }
    if (!numberPattern.test(text)) {
        showError("Недопустимые символы: используйте только цифры 0-9.");
        return;
    }
    const quantity = parseInt(text, 10);
    if (quantity < 1) {
        showError("Количество должно быть больше нуля.");
        return;
    }
    const unitPrice = getUnitPrice();
    showResult(unitPrice, unitPrice * quantity);
}

function onServiceChange() {
    updateVisibility();
    recalculate();
}

function preventSubmit(event) {
    event.preventDefault();
}

function init() {
    const form = document.getElementById("calc-form");
    const radios = document.querySelectorAll("input[name='service']");
    radios.forEach(function (radio) {
        radio.addEventListener("change", onServiceChange);
    });
    document.getElementById("quantity").addEventListener(
        "input",
        recalculate
    );
    document.getElementById("option").addEventListener(
        "change",
        recalculate
    );
    document.getElementById("property").addEventListener(
        "change",
        recalculate
    );
    form.addEventListener("submit", preventSubmit);
    updateVisibility();
    recalculate();
}

window.addEventListener("DOMContentLoaded", init);
