let subs : number | string = '1M'

let apiRequestStatus : 'pending' | 'success' | 'error' = 'pending'

let AirlineSeat: 'window' | 'aisle' | 'middle' = 'middle'

AirlineSeat = 'window'

const orders = ['12', `34`, '56', '78']

let currentOrder : string | undefined;

for(let order  of orders){
    if(order === '34'){
        currentOrder = order
        break
    }
    currentOrder = '18'
}

console.log(currentOrder)