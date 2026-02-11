import { useSelector, useDispatch } from 'react-redux';

import { cartActions } from '../../store/index.js';



import classes from './CartButton.module.css';

const CartButton = (props) => {

  const dispatch = useDispatch();
  const totalItems = useSelector(state => state.cart.totalQuantity)


  function handleCartToggle() {
    dispatch(cartActions.toggleCart())
  }

  return (
    <button onClick={handleCartToggle} className={classes.button}>
      <span>My Cart</span>
      <span className={classes.badge}>{totalItems}</span>
    </button>
  );
};

export default CartButton;
