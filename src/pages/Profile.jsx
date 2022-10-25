import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { getUser } from '../services/userAPI';

class Profile extends React.Component {
  state = { userInfos: {} };

  componentDidMount() {
    this.showUserData();
  }

  showUserData = async () => {
    const data = await getUser();
    this.setState({ userInfos: data });
  };

  render() {
    const { userInfos } = this.state;

    return (
      <div data-testid="page-profile">
        <Header />
        <img
          data-testid="profile-image"
          src={ userInfos.image }
          alt={ userInfos.name }
        />
        <p>{ userInfos.name }</p>
        <p>{ userInfos.email }</p>
        <p>{ userInfos.description }</p>
        <Link to="/profile/edit">Editar perfil</Link>
      </div>
    );
  }
}

export default Profile;
