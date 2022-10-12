import React from 'react';
import PropTypes from 'prop-types';
import { createUser } from '../services/userAPI';

class Login extends React.Component {
  state = {
    userName: '',
    isSubmitDisabled: true,
    isLoading: false,
  };

  loginHandleChange = ({ target }) => {
    const { name, value } = target;
    this.setState({ [name]: value }, () => {
      const { userName } = this.state;

      const caracterMin = 3;

      if (userName.length >= caracterMin) {
        this.setState({ isSubmitDisabled: false });
      } else {
        this.setState({ isSubmitDisabled: true });
      }
    });
  };

  onSubmitButtonClick = async () => {
    const { userName } = this.state;
    this.setState({ isLoading: true });
    await createUser({ name: userName });
  };

  render() {
    const { userName, isSubmitDisabled, isLoading } = this.state;

    const { history: { push } } = this.props;

    if (isLoading) return <h2>Carregando...</h2>;

    return (
      <div data-testid="page-login">
        <h2>Login</h2>

        <label htmlFor="userName">
          <input
            data-testid="login-name-input"
            type="text"
            name="userName"
            value={ userName }
            onChange={ this.loginHandleChange }
          />
        </label>

        <button
          data-testid="login-submit-button"
          type="submit"
          disabled={ isSubmitDisabled }
          onClick={ async () => {
            await this.onSubmitButtonClick();
            this.setState({ isLoading: false });
            push('/search');
          } }
        >
          Entrar
        </button>
      </div>
    );
  }
}

Login.propTypes = {
  push: PropTypes.func,
}.isRequired;

export default Login;
