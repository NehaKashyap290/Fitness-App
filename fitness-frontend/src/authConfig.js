export const authConfig = {
  clientId: 'oauth2-pkce-client',
  authorizationEndpoint: 'http://localhost:8181/realms/fitness-app/protocol/openid-connect/auth',
  tokenEndpoint: 'http://localhost:8181/realms/fitness-app/protocol/openid-connect/token',
  redirectUri: 'http://localhost:5173',
  scope: 'openid profile email offline_access',
  onRefreshTokenExpire: (event) => event.logIn(),
  autoLogin: false,
  logoutUrl: "http://localhost:8181/realms/fitness-app/protocol/openid-connect/logout?post_logout_redirect_uri=http://localhost:5173&client_id=oauth2-pkce-client"

}