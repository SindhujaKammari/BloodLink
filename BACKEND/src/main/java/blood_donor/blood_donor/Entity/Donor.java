package blood_donor.blood_donor.Entity;


import java.time.LocalDate;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Donor{
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID donorId;

    @NotBlank 
    private String donorName;
    @NotBlank 
    private String bloodType;
    @NotBlank 
    private String phoneNum; 
    @NotBlank 
    private String donorArea;
    @NotBlank 
    private String donorMandal;
    @NotBlank 
    private String donorDistrict;
    @JsonFormat(pattern = "dd-MM-yyyy")
    private LocalDate lastDonate;

}
