import java.nio.file.Files;
import java.nio.file.Path;

public class Data {
    public String content;

    public Data() throws Exception {
        this.content = Files.readString(Path.of("/Users/jakubnetrh/git/adventOfCode/adventOfCode_2026/day_2/src/data/data3.txt"));
    }
}
