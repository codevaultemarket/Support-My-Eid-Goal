let selectedAmount = 0;

const amountButtons = document.querySelectorAll(".amount-btn");
const customAmountInput = document.getElementById("customAmount");
const selectedAmountText = document.getElementById("selectedAmount");

/* ===========================
   SELECT PREDEFINED AMOUNTS
=========================== */

amountButtons.forEach(button => {

    button.addEventListener("click", () => {

        amountButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedAmount = parseFloat(button.dataset.amount);

        updateAmountDisplay();

    });

});

/* ===========================
   CUSTOM AMOUNT INPUT
=========================== */

customAmountInput.addEventListener("input", () => {

    const value = parseFloat(customAmountInput.value);

    if (!isNaN(value) && value > 0) {

        selectedAmount = value;

    } else {

        selectedAmount = 0;

    }

    amountButtons.forEach(btn => btn.classList.remove("active"));

    updateAmountDisplay();

});

/* ===========================
   UPDATE DISPLAY
=========================== */

function updateAmountDisplay() {

    selectedAmountText.innerText = "$" + selectedAmount.toFixed(2);

}

/* ===========================
   PAYPAL BUTTON RENDER
=========================== */

paypal.Buttons({

    style: {

        layout: 'vertical',

        color: 'gold',

        shape: 'rect',

        label: 'paypal'

    },

    createOrder: function(data, actions) {

        if (selectedAmount <= 0) {

            alert("Please select or enter an amount.");

            return;

        }

        return actions.order.create({

            purchase_units: [{

                amount: {

                    value: selectedAmount.toFixed(2)

                },

                description: "Support for Eid Clothes Goal"

            }]

        });

    },

    onApprove: function(data, actions) {

        return actions.order.capture().then(function(details) {

            alert(

                "Thank you " + details.payer.name.given_name +

                "! Your support means a lot."

            );

            selectedAmount = 0;

            customAmountInput.value = "";

            updateAmountDisplay();

        });

    },

    onCancel: function () {

        alert("Payment cancelled.");

    },

    onError: function (err) {

        console.error(err);

        alert("Something went wrong with the payment.");

    }

}).render('#paypal-button-container');
