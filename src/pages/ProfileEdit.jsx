import React from 'react';
import PropTypes from 'prop-types';
import Header from '../Components/Header';
import { getUser, updateUser } from '../services/userAPI';

class ProfileEdit extends React.Component {
  state = {
    userName: '',
    userEmail: '',
    userDescription: '',
    userImage: '',
    isSaveDisabled: true,
  };

  componentDidMount() {
    this.showUserData();
  }

  showUserData = async () => {
    const data = await getUser();
    this.setState({
      userName: data.name,
      userEmail: data.email,
      userDescription: data.description,
      userImage: data.image,
    });
  };

  profileEditHandleChange = ({ target }) => {
    const { name, value } = target;
    this.setState({ [name]: value }, () => {
      const { userName, userEmail, userDescription, userImage } = this.state;

      const caracterMin = 3;

      if (userName.length >= caracterMin && userName !== ''
      && userEmail !== '' && userDescription !== ''
      && userImage !== '' && userEmail.includes('@')
      && userEmail.includes('.com')) {
        this.setState({ isSaveDisabled: false });
      } else {
        this.setState({ isSaveDisabled: true });
      }
    });
  };

  onSaveNewProfileClick = async () => {
    const { userName, userEmail, userDescription, userImage } = this.state;
    await updateUser({
      name: userName,
      email: userEmail,
      description: userDescription,
      image: userImage,
    });
  };

  render() {
    const {
      userName,
      userEmail,
      userDescription,
      userImage,
      isSaveDisabled } = this.state;

    const { history: { push } } = this.props;

    return (
      <div data-testid="page-profile-edit">
        <Header />

        <label htmlFor="userName">
          <input
            data-testid="edit-input-name"
            type="text"
            name="userName"
            value={ userName }
            onChange={ this.profileEditHandleChange }
          />
        </label>

        <label htmlFor="userEmail">
          <input
            data-testid="edit-input-email"
            type="text"
            name="userEmail"
            value={ userEmail }
            onChange={ this.profileEditHandleChange }
          />
        </label>

        <label htmlFor="userDescription">
          <input
            data-testid="edit-input-description"
            type="text"
            name="userDescription"
            value={ userDescription }
            onChange={ this.profileEditHandleChange }
          />
        </label>

        <label htmlFor="userImage">
          <input
            data-testid="edit-input-image"
            type="text"
            name="userImage"
            value={ userImage }
            onChange={ this.profileEditHandleChange }
          />
        </label>

        <button
          data-testid="edit-button-save"
          type="button"
          disabled={ isSaveDisabled }
          onClick={ async () => {
            await this.onSaveNewProfileClick();
            push('/profile');
          } }
        >
          Editar perfil
        </button>

      </div>
    );
  }
}

ProfileEdit.propTypes = {
  push: PropTypes.func,
}.isRequired;

export default ProfileEdit;
