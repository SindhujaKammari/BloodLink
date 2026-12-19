package blood_donor.blood_donor.Service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import blood_donor.blood_donor.Config.ModelMap;
import blood_donor.blood_donor.DTO.SignUpDTO;
import blood_donor.blood_donor.Entity.SignUp;
import blood_donor.blood_donor.Repos.SignUpRepo;

public class AuthService {
    private final ModelMap modelMapper;
    private final SignUpDTO signUpDTO;
    private final SignUpRepo signUpRepo;
    private PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(SignUpDTO signUpDTO,SignUpRepo signUpRepo,ModelMap modelMapper){
        this.signUpDTO = signUpDTO;
        this.signUpRepo = signUpRepo;
        this.modelMapper = modelMapper;
    }

    public SignUpDTO register(SignUp signUp){
        
        SignUp newUser = new SignUp();
        newUser.setName(signUp.getName());
        String encodedPassword = passwordEncoder.encode(signUp.getPassword());
        newUser.setPassword(encodedPassword);
        newUser.setUserName(signUp.getUserName());
        newUser.setRole("USER");
        signUpRepo.save(newUser);
        SignUpDTO newSignUpDTO = modelMapper.map(newUser,SignUpDTO.class);
    }
}
