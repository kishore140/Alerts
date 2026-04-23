package main.java.com.apiautomation.ClientServlet;

import main.java.com.apiautomation.ErrorAndLoggers.AlertError;
import main.java.com.apiautomation.ErrorAndLoggers.PrintLogger;
import org.json.simple.JSONObject;

import javax.servlet.ServletException;
import javax.servlet.http.*;
import java.io.IOException;
import java.util.logging.Level;
import java.util.logging.Logger;


public class AlertClientServlet extends HttpServlet {

    public static final Logger logger=Logger.getLogger(AlertClientServlet.class.getName());

    @Override
    public void service(HttpServletRequest req, HttpServletResponse res) throws ServletException, IOException {
        AlertClientServletController controller=new AlertClientServletController(req,res);
        String action=controller.getAction(req);
        logger.log(Level.INFO,"Request Action {0}",action);
        if(AlertClientConstant.CREATE_ALERT.equalsIgnoreCase(action)){
            try{
                String alertName=controller.getParamter("Name");
            }
            catch (AlertError err){
                logger.log(Level.INFO,"Stack Trace {0} ", PrintLogger.getStackTrace(err));
            }
        }
        else if(AlertClientConstant.USERDETAILS.equalsIgnoreCase(action)){
            int userID=Integer.parseInt(controller.getDefaultParameter("userID","1"));
            JSONObject userDeatils=new JSONObject();
            userDeatils.put("username","kishore");
            userDeatils.put("userRole","Administrator");
            userDeatils.put("activeAlerts",6);
            userDeatils.put("warningAlerts",7);
            userDeatils.put("disableAlerts",8);
            res.setStatus(HttpServletResponse.SC_OK);
            res.getWriter().write(userDeatils.toString());
        }
        else if (AlertClientConstant.ALERTSLIST.equalsIgnoreCase(action)) {
            JSONObject userDeatils=new JSONObject();
            for(int i=0;i<5;i++){
                JSONObject alertDetails=new JSONObject();
                alertDetails.put("alertID",i);
                alertDetails.put("alertName","Test "+i);
                alertDetails.put("alertFreq","5 mins");
                alertDetails.put("alertStatus",1);
                userDeatils.put(i,alertDetails);
            }
            res.setStatus(HttpServletResponse.SC_OK);
            res.getWriter().write(userDeatils.toString());
        } else{

        }
    }
}
