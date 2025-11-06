/*
    Callback Hell
    Pyriamid of Doom
    Inversion of Control

    bookHotel --> proceedPayment --> showBookingStatus --> updateBookingHistory (APIs)
*/

bookHotel(hotelId, function() {
    if (error) {
        handleError
    } else {
        proceedToPayment(hotelId, function() {
            if (error) {
                handleError
            } else {
                showBookingStatus(function() {
                    if (error) {
                        handleError
                    } else {
                        updateBookingHistory(function() {
                            if (error) {
                                handleError
                            } else {
                                success
                            }
                        })
                    }
                })
            }
        })
    }
})

bookHotel(hotelId, function() {
    proceedToPayment(hotelId, function() {
        
    })
})