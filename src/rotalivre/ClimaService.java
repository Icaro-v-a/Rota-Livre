package rotalivre;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;
public class ClimaService {
    private final ClienteHttp http=new ClienteHttp();
    private final String geo=System.getenv().getOrDefault("GEO_BASE","https://geocoding-api.open-meteo.com");
    private final String clima=System.getenv().getOrDefault("CLIMA_BASE","https://api.open-meteo.com");
    public List<Map<String,Object>> buscar(String cidade){
        // TODO 2: chamar /v1/search e transformar results no contrato do README.
        throw new ApiException(501,"Busca de cidades ainda não implementada.");
    }
    public Map<String,Object> previsao(double lat,double lon){
        // TODO 3: chamar /v1/forecast com os parâmetros do README e transformar current e daily.
        throw new ApiException(501,"Previsão ainda não implementada.");
    }
    static String textoClima(int codigo){
        // TODO 3: converter os códigos WMO conforme tabela do README.
        return "Não classificado";
    }
    static String recomendacao(double chuva,double vento){
        // TODO 3: aplicar as regras de recomendação da atividade.
        return "Não calculada";
    }
}
