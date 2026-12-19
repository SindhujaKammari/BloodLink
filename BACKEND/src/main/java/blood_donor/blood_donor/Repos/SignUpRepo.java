package blood_donor.blood_donor.Repos;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import blood_donor.blood_donor.Entity.SignUp;

public interface SignUpRepo extends JpaRepository<SignUp, UUID> {
}
