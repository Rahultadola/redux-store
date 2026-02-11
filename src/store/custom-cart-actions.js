const sendCartData = (cart) => {
	return async (dispatch) => {
		dispatch(
			uiActions.showNotification({
				status: 'pending',
				title: 'Sending...',
				message: 'Sending cart data!'
			})
		);

		const sendData = async () => {
			const response = await fetch(
				'https://react-http-a8kd3.firebase.com/cart.json', 
				{
					method: 'PUT',
					body: JSON.stringify(cart),
				}
			);

			if( !response.ok ) {
				throw new Error('Sending cart data failed.')
			}
		};


		try {
			await sendData();

			dispatch(
				uiActions.showNotification({
					status: 'pending',
					title: 'Sending...',
					message: 'Sending cart data!'
				})
			);

		} catch(error) {
			dispatch(
				uiActions.showNotification({
					status: 'pending',
					title: 'Sending...',
					message: 'Sending cart data!'
				})
			);
		}
		
	};
}