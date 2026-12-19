package blood_donor.blood_donor.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @AllArgsConstructor @NoArgsConstructor
public class SignUpDTO{
    private String userName ;
    private String name;
    private String password;
    private String message;
}
