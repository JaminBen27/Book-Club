package DB;

//Intermediary class for connecting frontend to backend

import bookclub.api.Security.User.User;
import bookclub.api.Security.User.UserDb;

import java.util.List;

public class UserGateway {
    private UserDb userDb;

    public void addAccount(User user) {
        userDb.addUser(user);
    }

    public boolean verifyLogin(User user){
        boolean login = false;
        List<User> allUsers = userDb.getAllUsers();
        // iterate through the list and find a matching user/pass
        for(User u : allUsers){
            if(u.getUsername().equals(user.getUsername()) &&
                    u.getPassword().equals(user.getPassword())){
                login = true;
            }
        }
        return login;
    }

    public UserGateway(){}
}
