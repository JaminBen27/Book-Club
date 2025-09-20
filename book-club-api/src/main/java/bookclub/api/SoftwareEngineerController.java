package bookclub.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("software-enginners")
public class SoftwareEngineerController {
    @GetMapping
    public List<SoftwareEngineer> getEngineers()
    {
        return List.of(
        new SoftwareEngineer
            (1,"James","js,node,react,twailwind"),
        new SoftwareEngineer
                (2,"Jamila","java,spring,springboot")
        );
    }
}
